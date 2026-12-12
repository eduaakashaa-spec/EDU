/* Accountancy Studio (Class 11) · Chapter 1 · Introduction to Accounting (members).
   Topics, formats and rules, six practice labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 1 Theoretical Framework, 12 marks of 80 with Chapter 2): accounting concept, meaning,
   as a source of information, objectives, advantages and limitations, types of accounting information, users and their needs,
   qualitative characteristics, role of accounting in business, and the basic accounting terms from entity to trade and cash discount.
   Journal entries appear only as a "looking ahead" to Chapter 3. Names and figures are made up for practice. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* Indian digit grouping: 125000 -> 1,25,000; keeps paise only when there are any */
  function grp(n) {
    n = +n; if (!isFinite(n)) n = 0;
    var neg = n < 0, r = Math.round(Math.abs(n) * 100) / 100, s = r % 1 ? r.toFixed(2) : String(r), p = s.split('.'), x = p[0], l3 = x.slice(-3), rest = x.slice(0, -3);
    if (rest) l3 = ',' + l3;
    return (neg ? '−' : '') + rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + l3 + (p[1] ? '.' + p[1] : '');
  }
  function inr(n) { n = +n || 0; return (n < 0 ? '−' : '') + '₹' + grp(Math.abs(n)); }
  (function () { if ($('#ac-style')) return; var st = document.createElement('style'); st.id = 'ac-style'; st.textContent = '#oc .ac-t td.r,#oc .ac-t th.r{text-align:right;white-space:nowrap}#oc .ac-t tr.c td{border-top:0}#oc .ac-t tr.tot td{font-weight:700;border-top:2px solid var(--navy)}#oc .ac-t td.in{padding-left:30px}#oc .ac-t .nar{font-style:italic;color:var(--mut)}#oc .ac-t td.nw{white-space:nowrap}#oc .ac-j{min-width:540px}#oc .ac-j td:nth-child(2){min-width:230px}#oc .ac-w{min-width:580px}'; document.head.appendChild(st); })();
  /* a plain table: head = labels, rows = arrays of cells (HTML), right = indexes of amount columns, tot = index of a total row */
  function tb(head, rows, right, tot) {
    right = right || [];
    return '<div class="oc-scroll"><table class="oc-tbl ac-t' + (head.length >= 4 ? ' ac-w' : '') + '"><tr>' + head.map(function (h, i) { return '<th' + (right.indexOf(i) > -1 ? ' class="r"' : '') + '>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r, j) { return '<tr' + (tot === j || (tot && tot.indexOf && tot.indexOf(j) > -1) ? ' class="tot"' : '') + '>' + r.map(function (c, i) { return '<td' + (right.indexOf(i) > -1 ? ' class="r"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  /* journal: entries [{d, dr:[[account, amount]], cr:[[account, amount]], n: narration}] */
  function jt(E) {
    var h = '<div class="oc-scroll"><table class="oc-tbl ac-t ac-j"><tr><th>Date</th><th>Particulars</th><th>L.F.</th><th class="r">Dr (₹)</th><th class="r">Cr (₹)</th></tr>';
    E.forEach(function (e) {
      e.dr.forEach(function (x, i) { h += '<tr' + (i ? ' class="c"' : '') + '><td class="nw">' + (i ? '' : esc(e.d || '')) + '</td><td>' + esc(x[0]) + ' <span style="float:right;padding-left:10px">Dr</span></td><td></td><td class="r">' + grp(x[1]) + '</td><td></td></tr>'; });
      e.cr.forEach(function (x) { h += '<tr class="c"><td></td><td class="in">To ' + esc(x[0]) + '</td><td></td><td></td><td class="r">' + grp(x[1]) + '</td></tr>'; });
      if (e.n) h += '<tr class="c"><td></td><td class="in nar">(' + esc(e.n) + ')</td><td></td><td></td><td></td></tr>';
    });
    return h + '</table></div>';
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'meaning', icon: '📒', name: 'Accounting: meaning and the accounting process',
      idea: 'Accounting is the process of identifying, measuring, recording, classifying, summarising, analysing, interpreting and communicating the financial information of an organisation, so that its users can make decisions. In 1941 the American Institute of Certified Public Accountants described it as the art of recording, classifying and summarising, in a significant manner and in terms of money, transactions and events which are, at least in part, of a financial character, and interpreting the results. In 1966 the American Accounting Association stressed the purpose: identifying, measuring and communicating economic information so that users can make informed judgements and decisions. Bookkeeping is the first part only: recording and classifying. Accounting takes the books further, to statements, analysis and reports.',
      f: [['Identifying', 'pick out only the transactions and events of a financial character'],
        ['Measuring', 'express each one in money (₹ in India); things that cannot be measured in money are left out'],
        ['Recording', 'write each transaction in the journal or a subsidiary book, in date order'],
        ['Classifying', 'group like items together in ledger accounts: all rent in Rent A/c, all dealings with Arjun Stores in Arjun Stores A/c'],
        ['Summarising', 'prepare the trial balance and then the financial statements'],
        ['Analysing and interpreting', 'study the statements to judge profit, liquidity and solvency, and explain what they mean'],
        ['Communicating', 'give the information to the users, in time and in a form they understand']],
      ex: [{ q: 'Which of these will Meena Traders record in its books? (a) Meena hires a salesman at ₹15,000 a month, starting next month. (b) Goods worth ₹20,000 are sold to Arjun Stores on credit. (c) The shop manager is honest and hardworking.',
        a: '<p><b>Only (b).</b> It has happened, it is of a financial character and it is measured in money: ₹20,000.</p><p>(a) is only an agreement so far. Salary is recorded when it falls due. (c) matters to the business but cannot be measured in money, so it is not recorded.</p>' },
        { q: 'Distinguish between bookkeeping and accounting.',
          a: tb(['Basis', 'Bookkeeping', 'Accounting'], [['Scope', 'Recording and classifying transactions', 'Recording, classifying, summarising, analysing, interpreting and communicating'], ['Stage', 'First stage: the base', 'Starts where bookkeeping ends'], ['Objective', 'Keep a systematic record', 'Find the profit and position and give information to users'], ['Done by', 'Junior staff (bookkeepers)', 'Senior staff (accountants)'], ['Analysis', 'None', 'Analysis and interpretation are part of it']]) }],
      rules: [['Only transactions and events of a financial character are recorded', 'Non-money facts such as staff skill, a strike threat or a new competitor matter to the business but are not entered in the books.'],
        ['Bookkeeping is a part of accounting, not the same thing', 'Some books end bookkeeping at posting to the ledger, others include balancing; either is fine if you say it records and classifies.'],
        ['Accounting is an information system', 'It gives information. Users take the decisions.'],
        ['Accounting is called the language of business', 'Like any language it has rules (GAAP and Accounting Standards, in Chapter 2) so that everyone reads it the same way.']],
      hooks: [['“I M R C S A I C”', 'Identify, Measure, Record, Classify, Summarise, Analyse, Interpret, Communicate: the accounting process in order.'], ['“Bookkeeping is the base, accounting is the building”', 'Bookkeeping records; accounting uses the records to report and explain.']],
      mist: ['Saying accounting records every event, including those that cannot be measured in money.', 'Treating bookkeeping and accounting as the same thing.', 'Leaving out communicating, the step that makes accounting useful to anyone.'],
      board: 'MCQs and 1-mark questions on the definition and the order of the steps; a 3-mark question on bookkeeping against accounting; assertion-reason on why the manager’s honesty is not recorded.', lab: 'classify' },

    { id: 'source', icon: '📡', name: 'Accounting as a source of information, and the types of accounting information',
      idea: 'A business produces a stream of raw data: bills, receipts, salary sheets. Accounting turns this data into information that people can act on, which is why it is called a source of information and the language of business. Accounting information is of two main types. Information about profit or loss is given by the income statement (the Trading and Profit and Loss Account): revenue and expenses of a period. Information about financial position is given by the balance sheet: assets, liabilities and capital on a date. Some books also sort accounting by the branch that produces the information: financial accounting (past transactions, for owners and outsiders), cost accounting (the cost of each product, to control cost and fix prices) and management accounting (information for planning, control and decisions inside the firm), with newer areas such as tax accounting, human resource accounting and social responsibility accounting.',
      f: [['Data → recording, classifying, summarising → information', 'raw transactions become useful only after they are processed'],
        ['Income statement (Trading and Profit and Loss Account)', 'for a period: revenue − expenses = profit (or loss)'],
        ['Balance sheet', 'on a date: assets = liabilities + capital, the financial position'],
        ['Financial accounting', 'records past transactions and reports profit and position, mainly for owners and outsiders'],
        ['Cost accounting', 'finds and controls the cost of each product, job or process'],
        ['Management accounting', 'gives managers information for planning, control and decisions']],
      ex: [{ q: 'From these figures of Meena Traders for 2026-27, prepare a simple income statement and balance sheet. Sales ₹6,00,000; cost of goods sold ₹4,20,000; salaries ₹60,000; rent ₹36,000. On 31 March 2027: furniture ₹1,50,000; stock ₹1,20,000; debtors ₹90,000; cash ₹64,000; creditors ₹1,00,000; bank loan (repayable in 2031) ₹80,000. Opening capital ₹2,00,000 and drawings ₹40,000.',
        a: '<p><b>Step 1: profit for the period.</b></p>' + tb(['Income statement for the year ended 31 March 2027', '₹'], [['Sales', grp(600000)], ['Less: cost of goods sold', '(' + grp(420000) + ')'], ['Gross profit', grp(180000)], ['Less: salaries', '(' + grp(60000) + ')'], ['Less: rent', '(' + grp(36000) + ')'], ['Net profit', grp(84000)]], [1], 5) +
          '<p style="margin-top:10px"><b>Step 2: closing capital</b> = 2,00,000 + 84,000 − 40,000 = ₹2,44,000.</p><p><b>Step 3: position on a date.</b></p>' +
          tb(['Liabilities and capital', '₹', 'Assets', '₹'], [['Capital', grp(244000), 'Furniture', grp(150000)], ['Bank loan', grp(80000), 'Stock', grp(120000)], ['Creditors', grp(100000), 'Debtors', grp(90000)], ['', '', 'Cash', grp(64000)], ['Total', grp(424000), 'Total', grp(424000)]], [1, 3], 4) +
          '<p style="margin-top:8px">Both sides total ₹4,24,000: the profit of the period flows into capital, which links the two statements.</p>' }],
      rules: [['Profit or loss is for a period; financial position is on a date', 'Write “for the year ended 31 March 2027” on the income statement and “as at 31 March 2027” on the balance sheet.'],
        ['Financial accounting information is mostly about the past', 'Management accounting also uses budgets and forecasts for the future.'],
        ['Accounting information is expressed in money', 'Notes to the accounts may add facts in words, such as a pending court case.'],
        ['The two statements are linked through capital', 'Net profit is added to capital and drawings are deducted, so a wrong profit makes the balance sheet wrong too.']],
      hooks: [['“The P&L is a film, the balance sheet is a photo”', 'The income statement covers a period; the balance sheet is a snapshot on one date.'], ['“Data in, information out”', 'Accounting is the machine in the middle.']],
      mist: ['Heading a balance sheet “for the year ended”.', 'Putting an expense such as rent in the balance sheet.', 'Calling cost accounting and management accounting the same thing.'],
      board: 'Short answers: accounting as a source of information, and the two types of accounting information with the statement that gives each; MCQs on the branches of accounting.', lab: 'pgl' },

    { id: 'objectives', icon: '🎯', name: 'Objectives of accounting and its role in business',
      idea: 'Accounting is kept for a purpose. Its objectives are: to keep a complete and systematic record of business transactions (memory cannot hold them all); to find the profit or loss of each period; to show the financial position on a date; to give useful information to the different users; and, as many books add, to help prevent and detect errors and frauds through checks and control. Its role in business follows from these: it is the language of business, a historical record of transactions, a picture of the current economic reality (the present position), an information system linking the firm to its users, and a tool that helps meet legal needs (income tax, GST returns, the Companies Act) and helps managers plan and control.',
      f: [['Systematic record', 'every transaction in date order, so nothing depends on memory'],
        ['Profit or loss', 'income statement for the period: revenue − expenses'],
        ['Financial position', 'balance sheet on a date: what the business owns and owes'],
        ['Information to users', 'owners, managers, lenders, government and others, each for its own decisions'],
        ['Prevent and detect errors and frauds', 'checks such as the trial balance and internal control'],
        ['Role: language of business', 'communicates results in a form all users understand'],
        ['Role: historical record, current reality, information system', 'records the past, shows the present, feeds decisions for the future']],
      ex: [{ q: 'State any three objectives of accounting. (3 marks)',
        a: '<ol class="oc-list" style="padding-left:20px"><li><b>Maintaining records:</b> all transactions are recorded systematically so that the business does not depend on memory.</li><li><b>Finding profit or loss:</b> the income statement shows whether the business earned a profit or suffered a loss in the period.</li><li><b>Showing financial position:</b> the balance sheet shows assets, liabilities and capital on a date, so the owner knows what the business owns and owes.</li></ol><p class="oc-small">One mark for each objective with its line of explanation. Any of the other objectives (information to users, preventing errors and frauds) is also correct.</p>' },
        { q: 'How does accounting help Arjun Stores meet its legal needs?',
          a: '<p>The income tax return needs the profit for the year; the GST return needs the output tax on sales and the input tax on purchases; a bank asks for the balance sheet before a loan. All of these come straight from the accounts, so accounting is a legal need as well as a management tool.</p>' }],
      rules: [['The main objective is to give useful information for decisions', 'Recording is the means, not the end.'],
        ['Accounting helps detect errors and frauds', 'It cannot guarantee that there are none: some errors do not affect the trial balance (Chapter 6).'],
        ['Accounting records the past but helps plan the future', 'The plan is made by management using accounting data; accounting does not forecast by itself.']],
      hooks: [['“R P P I”', 'Record, Profit, Position, Inform: the four core objectives.'], ['“Past, present, future”', 'Historical record (past), current economic reality (present), information for decisions (future).']],
      mist: ['Writing “to earn profit” as an objective of accounting: earning profit is an objective of the business, not of accounting.', 'Listing objectives without one line of explanation each.', 'Mixing objectives with advantages: keep the headings apart.'],
      board: '3-mark and 4-mark questions on objectives and on the role of accounting; MCQs on which objective a given statement serves.', lab: 'users' },

    { id: 'advlim', icon: '⚖️', name: 'Advantages and limitations of accounting',
      idea: 'Good accounting helps the owner and everyone dealing with the business. It replaces memory, lets you compare results of different years and different firms, supports decisions, serves as evidence in courts, helps settle taxes, helps value the business when it is sold and gives information to users. But accounting has limits. It records only what can be measured in money; it shows assets at historical cost, so it ignores changes in price levels; it uses estimates and personal judgement (depreciation, doubtful debts), so it is not fully exact; it can be manipulated (window dressing); and it is mostly about the past.',
      f: [['Replaces memory', 'thousands of transactions are kept in order'],
        ['Comparison of results', 'with past years (intra-firm) and with other firms (inter-firm)'],
        ['Helps decision making', 'pricing, cost control, expansion'],
        ['Evidence in legal matters', 'accounts kept properly are accepted as evidence'],
        ['Helps in tax and in sale of business', 'profit for income tax; valuation of the business when it is sold'],
        ['Limitation: only money items', 'skill of staff, goodwill built up over years (unless bought) are not recorded'],
        ['Limitation: historical cost', 'ignores inflation and the current value of assets'],
        ['Limitation: estimates and window dressing', 'figures depend on judgement and can be shown better than they are']],
      ex: [{ q: 'Arjun Stores bought land in 2012 for ₹10,00,000. In 2027 similar land sells for ₹40,00,000. What does the balance sheet show, and which limitation does this illustrate?',
        a: tb(['Item', 'Shown in the books', 'Current market value'], [['Land', inr(1000000), inr(4000000)]], [1, 2]) + '<p style="margin-top:8px">The land stays at its cost, ₹10,00,000. The books ignore the rise in prices, so the balance sheet understates what the business is worth. This is the limitation of <b>historical cost</b> (ignoring price-level changes). It follows the cost concept of Chapter 2.</p>' }],
      rules: [['Accounting helps compare results', 'Only when the same methods are used every year (consistency, Chapter 2).'],
        ['Accounting records only money items', 'Important facts that cannot be measured in money may be given in notes, but they do not enter the accounts.'],
        ['Accounting is not fully exact', 'Depreciation and provisions are estimates; two honest accountants may reach slightly different profits.']],
      hooks: [['“MEDAL” for advantages', 'Memory replaced, Evidence in court, Decisions, Analysis and comparison, Legal and tax needs.'], ['“Money, history, guesses, make-up”', 'Limitations: only money items, historical cost, estimates, window dressing.']],
      mist: ['Writing “accounting shows the market value of assets”.', 'Giving a limitation without saying why it is one.', 'Forgetting that comparison needs consistent methods.'],
      board: '3 or 4-mark questions listing advantages or limitations with a line each; assertion-reason on historical cost and price changes.', lab: 'pgl' },

    { id: 'users', icon: '👥', name: 'Users of accounting information and their needs',
      idea: 'Different people use accounting information for different decisions. Internal users run the business from inside: the owners (in a sole proprietorship the owner also manages) and the management at every level. External users are outside the day-to-day running: investors and potential investors, creditors (suppliers) and lenders (banks), the government and tax authorities, regulators such as the Registrar of Companies and SEBI for companies, employees and their unions, customers, and researchers. Books differ on employees: many treat them as external users with an interest, NCERT lists labour unions among the external users. Know the need of each user: that is how the question is asked.',
      f: [['Owners', 'internal: profit earned, return on capital, safety of the investment'],
        ['Management', 'internal: cost, efficiency, planning, control, decisions'],
        ['Investors and potential investors', 'external: profitability and future earning capacity'],
        ['Creditors (suppliers)', 'external: will the firm pay on time? short-term liquidity'],
        ['Lenders (banks, financial institutions)', 'external: ability to pay interest and repay the loan, security available'],
        ['Government and tax authorities', 'external: profit for income tax, sales and purchases for GST, compliance with law'],
        ['Employees and labour unions', 'external (in most books): profit and stability for wages, bonus and job security'],
        ['Customers', 'external: continuity of supply, after-sales service'],
        ['Researchers', 'external: data for studies of business and the economy']],
      ex: [{ q: 'Name the user most interested in each piece of information about Meena Traders.',
        a: tb(['Information', 'User', 'Internal or external'], [['Can Meena Traders repay a ₹5,00,000 loan over five years?', 'Bank (lender)', 'External'], ['Did the business earn a fair return on my capital?', 'Owner', 'Internal'], ['Which product line costs most to sell?', 'Management', 'Internal'], ['Is the GST on sales paid correctly?', 'Tax authorities', 'External'], ['Will the bonus be paid this year?', 'Employees', 'External (in most books)'], ['Will goods sent on 60 days’ credit be paid for?', 'Creditor (supplier)', 'External']]) }],
      rules: [['Internal users manage the business; external users only deal with it', 'In a sole proprietorship the owner is both owner and manager.'],
        ['Lenders look at long-term solvency; trade creditors look at short-term liquidity', 'A bank giving a short-term overdraft also looks at liquidity.'],
        ['Each user wants different information from the same statements', 'That is why general-purpose financial statements must be reliable, relevant, understandable and comparable.']],
      hooks: [['“OM inside, the rest outside”', 'Owners and Management are internal; everyone else is external.'], ['“Bank asks: can you repay? Supplier asks: can you pay soon?”', 'Lenders and creditors want different things.']],
      mist: ['Calling the bank an internal user because it holds the business account.', 'Giving the same need for creditors and investors.', 'Writing users without their needs: the marks are for the needs.'],
      board: 'Match users to needs (MCQ or 3-mark); list internal and external users; assertion-reason on why lenders need the balance sheet.', lab: 'users' },

    { id: 'qual', icon: '✅', name: 'Qualitative characteristics of accounting information',
      idea: 'Information helps only if it has certain qualities. Reliability: it is free from error and bias, faithfully represents what happened, and can be verified from documents (verifiability, neutrality). Relevance: it can change a decision; it must be available in time and help predict the future or confirm past expectations. Understandability: it is presented clearly, so users with a fair knowledge of business can follow it. Comparability: it can be compared over time for the same firm (intra-firm) and with other firms (inter-firm), which needs the same methods and the same format. Reliability and relevance sometimes pull against each other: waiting to check everything makes information reliable but late.',
      f: [['Reliability', 'verifiable, free from error and bias, faithful representation, neutral'],
        ['Relevance', 'timely, with predictive or feedback (confirmatory) value'],
        ['Understandability', 'clear presentation, suitable classification, explained terms'],
        ['Comparability', 'intra-firm (over years) and inter-firm (with others): same methods, same format']],
      ex: [{ q: 'Which quality is missing in each case?',
        a: tb(['Situation', 'Quality missing'], [['Accounts for 2025-26 are given to the bank only in 2028.', 'Relevance (not timely)'], ['Stock is valued at the owner’s guess with no stock sheet or bill.', 'Reliability (not verifiable)'], ['The firm changes its depreciation method every year.', 'Comparability'], ['The report is full of codes that only the accountant understands.', 'Understandability'], ['The accountant shows a higher profit to please the owner.', 'Reliability (not neutral)']]) }],
      rules: [['Information must be both reliable and relevant', 'Too much checking can make it late; a balance is needed.'],
        ['Comparability needs consistent methods', 'A change is allowed for a good reason, but its effect must be disclosed.'],
        ['Understandable does not mean simple', 'Users are expected to have a reasonable knowledge of business; complex items are explained, not left out.']],
      hooks: [['“RRUC”', 'Reliability, Relevance, Understandability, Comparability.'], ['“True, on time, clear, comparable”', 'The four qualities in plain words.']],
      mist: ['Mixing reliability (true and verifiable) with relevance (useful for the decision in time).', 'Forgetting the two kinds of comparability: intra-firm and inter-firm.', 'Thinking timeliness belongs to reliability.'],
      board: '1-mark: name the quality from a situation; 3 or 4-mark: explain the qualitative characteristics.', lab: 'users' },

    { id: 'terms1', icon: '🧱', name: 'Basic terms I: entity, business transaction, capital and drawings',
      idea: 'Entity means a thing with a definite individual existence. A business entity is a specifically identifiable business, such as Meena Traders, and its books are kept from its point of view, separate from its owner Meena. A business transaction is an economic activity that changes the financial position of the business and can be measured in money: buying goods, paying rent, selling on credit. It can be a cash transaction (payment at once) or a credit transaction (payment later). Capital is the amount the owner invests in the business; for the business it is a liability towards the owner. It grows with profit and fresh capital and falls with losses and drawings. Drawings are cash or goods taken by the owner from the business for personal use: they reduce capital.',
      f: [['Capital = Assets − Liabilities', 'the owner’s claim on the business at any date'],
        ['Closing capital = Opening capital + Additional capital + Profit − Drawings', 'use a loss with a minus sign in place of profit'],
        ['Cash transaction', 'payment made or received at once'],
        ['Credit transaction', 'payment to be made or received later'],
        ['Drawings', 'cash, goods or any asset taken by the owner for personal use']],
      ex: [{ q: 'Meena started 2026-27 with capital of ₹3,00,000. During the year she brought in ₹50,000 more, the business earned a profit of ₹75,000 and she withdrew ₹30,000 for household use. On 31 March 2027 the assets were ₹6,50,000. Find the closing capital and the liabilities.',
        a: tb(['Working', '₹'], [['Opening capital', grp(300000)], ['Add: additional capital', grp(50000)], ['Add: profit for the year', grp(75000)], ['Less: drawings', '(' + grp(30000) + ')'], ['Closing capital', grp(395000)]], [1], 4) +
          '<p style="margin-top:8px">Liabilities = Assets − Capital = 6,50,000 − 3,95,000 = <b>₹2,55,000</b>.</p>' },
        { q: 'Which of these is a business transaction for Arjun Stores? (a) An order for goods worth ₹40,000 is received. (b) Goods worth ₹40,000 are supplied on credit against that order. (c) The owner pays his son’s school fees of ₹25,000 from the shop cash.',
          a: '<p>(b) is a credit transaction (a credit sale). (c) is a business transaction too: cash leaves the business, recorded as <b>drawings</b>, not as an expense. (a) is not a transaction yet: nothing has changed hands.</p>' }],
      rules: [['Capital is a liability of the business towards the owner', 'It is not paid back like a loan while the business runs; it is shown apart from outside liabilities.'],
        ['Anything the owner takes for personal use is drawings', 'Paying the owner’s personal income tax or life insurance premium from business cash is also drawings.'],
        ['Every transaction is an event, but not every event is a transaction', 'An event becomes a transaction only when money or money’s worth changes hands or a right or obligation arises.']],
      hooks: [['“Owner in = capital, owner out = drawings”', 'What the owner brings and takes.'], ['“Capital grows with P and A, shrinks with L and D”', 'Profit and Additional capital add; Loss and Drawings reduce.']],
      mist: ['Treating drawings as a business expense.', 'Calling an order a transaction before the goods move.', 'Forgetting that capital is a liability for the business.'],
      board: 'Define terms (1 mark); calculate closing capital or find the missing figure (3 marks); identify whether an item is drawings or an expense.', lab: 'classify' },

    { id: 'terms2', icon: '🏦', name: 'Basic terms II: assets and liabilities, non-current and current',
      idea: 'Assets are the economic resources the business owns or controls, whose cost or value can be measured in money and which will give future benefit. Non-current assets are held for use over a long period, not for sale: tangible ones you can touch (land, building, machinery, furniture, vehicles) and intangible ones you cannot (goodwill, patents, trademarks, copyrights, software), plus long-term investments. Current assets are expected to be turned into cash or used up within a year or the operating cycle: cash, bank balance, debtors, bills receivable, stock, prepaid expenses, short-term investments. Liabilities are obligations to outsiders (not the owner). Non-current liabilities are payable after more than a year, such as a long-term bank loan. Current liabilities are payable within a year: creditors, bills payable, outstanding expenses, bank overdraft, short-term loans.',
      f: [['Assets = Liabilities + Capital', 'every balance sheet must balance (Chapter 3 calls this the accounting equation)'],
        ['Current asset', 'to be realised, sold or used within 12 months or the operating cycle'],
        ['Non-current asset', 'held for use for more than a year, not for resale: tangible or intangible'],
        ['Current liability', 'payable within 12 months or the operating cycle'],
        ['Non-current liability', 'payable after 12 months'],
        ['Older names', 'fixed assets for non-current assets; long-term liabilities for non-current liabilities']],
      ex: [{ q: 'From the balances of Arjun Stores on 31 March 2027, group the assets and liabilities and find the capital. Building ₹5,00,000; furniture ₹60,000; goodwill (purchased) ₹40,000; stock ₹1,10,000; debtors ₹70,000; bills receivable ₹15,000; cash ₹25,000; prepaid rent ₹5,000; bank loan repayable in 2032 ₹2,00,000; creditors ₹90,000; bills payable ₹20,000; outstanding salary ₹15,000.',
        a: tb(['Group', 'Items', '₹'], [['Non-current assets', 'Building 5,00,000 + Furniture 60,000 + Goodwill 40,000', grp(600000)], ['Current assets', 'Stock 1,10,000 + Debtors 70,000 + B/R 15,000 + Cash 25,000 + Prepaid rent 5,000', grp(225000)], ['Total assets', '', grp(825000)], ['Non-current liabilities', 'Bank loan (2032)', grp(200000)], ['Current liabilities', 'Creditors 90,000 + B/P 20,000 + Outstanding salary 15,000', grp(125000)], ['Capital = Assets − Liabilities', '8,25,000 − 2,00,000 − 1,25,000', grp(500000)]], [2], [2, 5]) }],
      rules: [['Current or non-current depends on time: within 12 months or later', 'The part of a long-term loan due in the next 12 months is a current liability.'],
        ['An item is an asset only if the business owns or controls it and expects a benefit', 'Goodwill built up over the years is not recorded; only goodwill paid for is.'],
        ['Bank overdraft is a current liability', 'A bank balance (positive) is a current asset; the overdraft is the opposite.'],
        ['Whether something is an asset or goods depends on the business', 'Furniture is an asset for a shop that uses it, but goods (stock) for a furniture dealer.']],
      hooks: [['“Twelve months is the line”', 'Within 12 months: current. Beyond: non-current.'], ['“Touch it: tangible. Cannot touch it: intangible”', 'Machinery against patents and goodwill.']],
      mist: ['Showing bank overdraft as an asset.', 'Calling prepaid expenses a liability (they are a current asset).', 'Treating outstanding expenses as an expense in the balance sheet: they are a current liability.'],
      board: 'Classify given items as current or non-current (MCQ, 3 marks); define tangible and intangible assets; find capital from assets and liabilities.', lab: 'curnc' },

    { id: 'terms3', icon: '💸', name: 'Basic terms III: expenditure (capital and revenue), expense, revenue, income, profit, gain and loss',
      idea: 'Expenditure is spending money, or taking on a liability, to get assets, goods or services. Capital expenditure gives benefit for more than one year: buying or improving a non-current asset, including the costs of bringing it into use (freight, installation). Revenue expenditure gives benefit within the year and keeps the business running: rent, wages, repairs, purchase of goods for resale. An expense is the cost used up in earning revenue in the period. Revenue is the amount earned from the ordinary activities of the business: sales, commission, interest, rent received. Income is the increase in the wealth of the business over a period; it is a wider term that covers profit and gains, and many books write Income = Revenue − Expenses. Profit is the excess of the revenues of a period over the related expenses. A gain is a profit from an event incidental to the business, such as selling a non-current asset above its book value. A loss is the excess of expenses over revenue, or money lost with no benefit: theft, fire, an asset sold below book value.',
      f: [['Gross profit = Sales − Cost of goods sold', 'profit on trading, before other expenses'],
        ['Net profit = Gross profit − Other expenses + Other incomes and gains − Other losses', 'the final result of the period'],
        ['Gain (or loss) on sale of an asset = Sale price − Book value', 'positive: gain; negative: loss'],
        ['Capital expenditure', 'benefit beyond the year; acquires, extends or improves a non-current asset'],
        ['Revenue expenditure', 'benefit within the year; maintains the business or the asset']],
      ex: [{ q: 'Meena Traders: sales ₹5,00,000; cost of goods sold ₹3,50,000; rent, salaries and other expenses ₹90,000. Old furniture with a book value of ₹40,000 was sold for ₹30,000. Find the gross profit, the loss on furniture and the net profit.',
        a: tb(['Working', '₹'], [['Sales (revenue)', grp(500000)], ['Less: cost of goods sold (expense)', '(' + grp(350000) + ')'], ['Gross profit', grp(150000)], ['Less: other expenses', '(' + grp(90000) + ')'], ['Profit from operations', grp(60000)], ['Less: loss on sale of furniture (30,000 − 40,000)', '(' + grp(10000) + ')'], ['Net profit', grp(50000)]], [1], [2, 6]) +
          '<p style="margin-top:8px">The ₹30,000 from the furniture is not revenue: selling furniture is not the ordinary activity of Meena Traders. Only the loss of ₹10,000 affects profit.</p>' },
        { q: 'Classify as capital or revenue expenditure: (a) ₹2,00,000 for a new machine; (b) ₹8,000 freight and ₹12,000 installation for that machine; (c) ₹5,000 for repairs to an old machine; (d) ₹3,00,000 for goods bought for resale.',
          a: tb(['Item', 'Type', 'Reason'], [['(a) New machine', 'Capital', 'benefit over many years'], ['(b) Freight and installation', 'Capital', 'needed to bring the machine into use: added to its cost'], ['(c) Repairs', 'Revenue', 'only maintains the machine'], ['(d) Goods for resale', 'Revenue', 'used up in earning this year’s sales']]) }],
      rules: [['Expenditure that brings a non-current asset into working condition is capital', 'Wages paid to the firm’s own workers for installing a machine are capital, though wages are normally revenue.'],
        ['Repairs are revenue expenditure', 'Major overhaul or improvement that increases capacity or life is capital.'],
        ['Profit comes from the main business; a gain from incidental events', 'Sale of an old asset above book value is a gain, not sales revenue.'],
        ['A loss can arise without any benefit at all', 'Goods lost by fire or theft are a loss, not an expense of earning revenue.']],
      hooks: [['“Long benefit: capital. This year only: revenue”', 'The time test for expenditure.'], ['“Profit from trade, gain from the side”', 'Profit from ordinary activities; gain from incidental ones.']],
      mist: ['Treating money received from selling old furniture as revenue.', 'Calling installation charges revenue expenditure.', 'Using income, revenue and profit as if they meant the same.'],
      board: 'Classify capital and revenue expenditure (MCQ, 3 marks); differentiate among income, profit and gain (3 or 4 marks); compute gain or loss on sale of an asset.', lab: 'capex' },

    { id: 'terms4', icon: '🛒', name: 'Basic terms IV: purchases, sales, goods, stock, debtors, creditors and vouchers',
      idea: 'Purchases are goods bought for resale or for use in production, cash and credit both. Sales are goods sold, cash and credit both. Buying a machine for use is not a purchase in this sense, and selling old furniture is not a sale. Goods are the products the business deals in: for a stationer, pens; for a furniture dealer, furniture. Stock (inventory) is the goods unsold on a date: closing stock at the end of a period becomes the opening stock of the next. A manufacturer’s stock includes raw materials, work in progress and finished goods. A debtor owes money to the business, usually for goods sold on credit (debtors and bills receivable together are trade receivables). A creditor is owed money by the business, usually for goods bought on credit (creditors and bills payable together are trade payables). A voucher is the written document that supports a transaction: cash memo, invoice, receipt, pay-in slip, debit note or credit note. Vouchers are the evidence on which entries are made.',
      f: [['Purchases = Cash purchases + Credit purchases', 'only goods for resale or production'],
        ['Sales = Cash sales + Credit sales', 'only goods the business deals in'],
        ['Cost of goods sold = Opening stock + Purchases (+ direct expenses) − Closing stock', 'the expense matched against sales'],
        ['Trade receivables = Debtors + Bills receivable', 'current asset'],
        ['Trade payables = Creditors + Bills payable', 'current liability'],
        ['Voucher', 'source document: evidence for every entry']],
      ex: [{ q: 'Arjun Stores, a grocery shop, had these in 2026-27: cash purchases of goods ₹1,20,000; credit purchases of goods ₹2,30,000; a computer for the office ₹45,000; cash sales ₹2,00,000; credit sales ₹3,10,000; sale of an old printer ₹8,000; opening stock ₹40,000; closing stock ₹60,000. Find purchases, sales and cost of goods sold.',
        a: tb(['Working', '₹'], [['Purchases = 1,20,000 + 2,30,000 (computer left out: it is an asset)', grp(350000)], ['Sales = 2,00,000 + 3,10,000 (printer left out: not goods)', grp(510000)], ['Cost of goods sold = 40,000 + 3,50,000 − 60,000', grp(330000)]], [1]) }],
      rules: [['Purchases and sales include both cash and credit', 'Students often add only the cash figures.'],
        ['Purchases means goods, not assets', 'A computer bought by a computer dealer for resale is purchases; for a grocery shop it is an asset.'],
        ['A debtor is not always a customer', 'Anyone who owes the business money is a debtor, for example someone who bought an old asset on credit.'],
        ['Every entry needs a voucher', 'Small cash expenses without a bill are supported by a voucher made and signed inside the firm.']],
      hooks: [['“Goods depend on the trade”', 'The same item can be goods for one business and an asset for another.'], ['“Debtor owes us, we owe the creditor”', 'D for debt to us, C for credit we took.']],
      mist: ['Including the purchase of a machine in purchases.', 'Counting only cash sales as sales.', 'Mixing up debtors and creditors.'],
      board: 'MCQs and 1-mark definitions; compute purchases, sales or cost of goods sold (3 marks); “goods for one, asset for another” examples.', lab: 'classify' },

    { id: 'discount', icon: '🏷️', name: 'Discount: trade discount and cash discount',
      idea: 'A discount is a reduction in the amount payable. Trade discount is allowed by the seller on the list (catalogue) price at the time of sale, for buying in bulk or as a trade custom. It is shown only as a deduction on the invoice and is never recorded in the books: the sale and the purchase are recorded at the net (invoice) price. Cash discount is allowed by a creditor to a debtor for paying promptly, within the agreed period. It is recorded: for the seller it is discount allowed (a loss, an expense in the profit and loss account); for the buyer it is discount received (a gain, an income). Cash discount is worked out on the amount actually settled, after trade discount.',
      f: [['Trade discount = List price × trade discount %', 'deducted on the invoice; not entered in the books'],
        ['Invoice (net) price = List price − Trade discount', 'the amount at which the sale and purchase are recorded'],
        ['Cash discount = Amount settled × cash discount %', 'only if paid within the discount period'],
        ['Cash paid = Amount settled − Cash discount', 'the debtor’s account is cleared by cash plus discount'],
        ['Discount allowed', 'seller’s books: expense or loss'],
        ['Discount received', 'buyer’s books: income or gain']],
      ex: [{ q: 'Meena Traders sold goods to Arjun Stores at a list price of ₹50,000, less 10% trade discount, on terms of 2% cash discount if paid within 15 days. Arjun Stores paid within 15 days. Work out the amounts and show how Meena Traders will record them (looking ahead to Chapter 3).',
        a: tb(['Working', '₹'], [['List price', grp(50000)], ['Less: trade discount 10%', '(' + grp(5000) + ')'], ['Invoice price (recorded)', grp(45000)], ['Less: cash discount 2% of 45,000', '(' + grp(900) + ')'], ['Cash received', grp(44100)]], [1], [2, 4]) +
          '<p style="margin-top:10px"><b>In the books of Meena Traders</b></p>' + jt([{ d: '', dr: [['Arjun Stores A/c', 45000]], cr: [['Sales A/c', 45000]], n: 'Being goods sold on credit, list price ₹50,000 less 10% trade discount' }, { d: '', dr: [['Cash A/c', 44100], ['Discount Allowed A/c', 900]], cr: [['Arjun Stores A/c', 45000]], n: 'Being cash received within 15 days and 2% cash discount allowed' }]) +
          '<p class="oc-small" style="margin-top:6px">The trade discount of ₹5,000 appears nowhere in the books. The cash discount of ₹900 is recorded.</p>' }],
      rules: [['Trade discount is never recorded', 'It is only a deduction on the invoice; record the net amount.'],
        ['Cash discount is recorded only when payment is made within the period', 'If payment is late, the full amount is paid and no discount is recorded.'],
        ['Two trade discounts are applied one after the other', 'List ₹1,00,000 less 10% and 5%: 1,00,000 − 10,000 = 90,000, then 90,000 − 4,500 = ₹85,500 (not 15% of 1,00,000).'],
        ['Cash discount is worked out on the amount actually paid off', 'For a part payment, the discount is on the part settled.']],
      hooks: [['“Trade on the bill, cash in the books”', 'Trade discount stays on the invoice; cash discount enters the books.'], ['“Allowed is a loss, received is a gain”', 'Discount allowed (seller) is an expense; discount received (buyer) is an income.']],
      mist: ['Recording trade discount as an expense.', 'Working cash discount out on the list price instead of the invoice price.', 'Allowing cash discount when payment comes after the due period.'],
      board: 'Differences between trade and cash discount (3 marks); numericals on the invoice price and cash paid; MCQ on which discount is recorded.', lab: 'disc' }
  ];

  /* ------------------------------------------------------------------ lab helpers */
  var S = { pa: 500000, pc: 350000, pe: 90000, pb: 40000, ps: 30000, dl: 50000, dt: 10, dc: 2, dw: 1, dv: 'seller' };
  var FMT = { pa: inr, pc: inr, pe: inr, pb: inr, ps: inr, dl: inr, dt: function (v) { return v + '%'; }, dc: function (v) { return v + '%'; } };
  var state = { tab: 'start', topic: 'meaning', sim: 'classify' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + (FMT[k] ? FMT[k](S[k]) : S[k]) + '</b></label>'; }
  function acts(list) { return '<div class="oc-btns" style="margin-top:12px">' + list.map(function (a) { return '<button type="button" class="oc-btn ghost" data-act="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>'; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* one-question-at-a-time checker used by the classification and matching labs */
  function quiz(key, items, opts, intro) {
    var Q = { done: {} };
    S[key + 'i'] = 0; S[key + 'a'] = -1;
    /* item-specific options are shown in a rotated order so the answer is not always first; o.k maps shown position to original index */
    function ord(it, i) { var base = it.o || opts, n = base.length, r = it.o ? (i * 3 + 1) % n : 0, k = base.map(function (x, j) { return (j + r) % n; }), out = k.map(function (j) { return base[j]; }); out.k = k; return out; }
    return {
      html: function () {
        var it = items[S[key + 'i']] || items[0], o = ord(it, S[key + 'i']);
        return (intro ? '<p class="oc-small" style="margin:0 0 8px">' + intro + '</p>' : '') + '<div class="oc-ctl"><label>Item ' + (S[key + 'i'] + 1) + ' of ' + items.length + '</label></div><div class="oc-eq" style="font-family:inherit;font-size:16px">' + esc(it.q) + '</div>' +
          '<div class="oc-ctl"><label>Your answer</label>' + pills(key + 'a', o.map(function (x, j) { return [j, esc(x)]; }), S[key + 'a'], 'or') + '</div><div class="oc-out" id="o-' + key + '"></div>' +
          acts([['prev', '← Previous item'], ['next', 'Next item →'], ['reset', 'Start again']]);
      },
      update: function () {
        var out = $('#o-' + key); if (!out) return;
        var i = S[key + 'i'], it = items[i] || items[0], o = ord(it, i), a = S[key + 'a'], h;
        if (a < 0 || a >= o.length) h = '<p class="oc-small" style="margin:0">Decide first, then tap an answer. You get the reason at once.</p>';
        else {
          var ok = o.k[a] === it.a; if (!(i in Q.done)) Q.done[i] = ok;
          h = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✓ Correct: ' : '✗ Not quite. The answer is ') + esc((it.o || opts)[it.a]) + '.</div><p style="margin:8px 0 0">' + esc(it.w) + '</p>';
        }
        var n = Object.keys(Q.done).length, c = Object.keys(Q.done).filter(function (k) { return Q.done[k]; }).length;
        out.innerHTML = h + '<p class="oc-small" style="margin-top:8px">First tries this round: ' + c + ' correct of ' + n + ' answered, ' + items.length + ' items in all.</p>';
      },
      act: function (x) {
        var n = items.length;
        if (x === 'next') S[key + 'i'] = (S[key + 'i'] + 1) % n;
        else if (x === 'prev') S[key + 'i'] = (S[key + 'i'] + n - 1) % n;
        else if (x === 'reset') { S[key + 'i'] = 0; Q.done = {}; }
        S[key + 'a'] = -1;
      }
    };
  }

  /* 1 · classify into the elements */
  var EL = ['Asset', 'Liability', 'Capital', 'Drawings', 'Revenue', 'Expense'];
  SIM.classify = quiz('cl', [
    { q: 'Meena Traders buys a machine for its workshop.', a: 0, w: 'A resource owned by the business that will give benefit for years: a non-current asset.' },
    { q: 'Amount still owed to Ravi, who supplied goods on credit.', a: 1, w: 'Ravi is a creditor. The business must pay him: a current liability.' },
    { q: 'Cash brought in by Meena to start the business.', a: 2, w: 'What the owner invests is capital, a liability of the business towards the owner.' },
    { q: 'Goods taken by Meena for use at home.', a: 3, w: 'Anything the owner takes for personal use is drawings. It reduces capital; it is not an expense.' },
    { q: 'Goods sold to customers during the year.', a: 4, w: 'Sales are revenue from the ordinary activity of the business.' },
    { q: 'Rent paid for the shop for this year.', a: 5, w: 'A cost used up in earning this year’s revenue: an expense.' },
    { q: 'A bank loan taken for five years.', a: 1, w: 'An obligation to an outsider, payable after more than a year: a non-current liability.' },
    { q: 'Commission received for selling another firm’s goods.', a: 4, w: 'Earned by the business: revenue (other income).' },
    { q: 'Amount due from Sunita, to whom goods were sold on credit.', a: 0, w: 'Sunita is a debtor. The amount she owes is a current asset.' },
    { q: 'Meena’s personal life insurance premium paid from the business bank account.', a: 3, w: 'A personal payment of the owner made from business funds is drawings.' },
    { q: 'A trademark bought from another company.', a: 0, w: 'An intangible non-current asset: it is owned and gives future benefit.' },
    { q: 'Wages paid to workers this month.', a: 5, w: 'A cost of earning this period’s revenue: an expense.' },
    { q: 'Salary for March not yet paid on 31 March.', a: 1, w: 'Outstanding salary is owed to the staff: a current liability (the salary itself is also charged as an expense).' },
    { q: 'Interest received on a fixed deposit.', a: 4, w: 'Income earned by the business: revenue.' },
    { q: 'Goods unsold on 31 March (closing stock).', a: 0, w: 'Stock is a current asset: it will be sold within the year.' },
    { q: 'Further cash introduced by Meena during the year.', a: 2, w: 'Additional capital increases the owner’s claim.' },
    { q: 'Bank overdraft on 31 March.', a: 1, w: 'The business owes the bank: a current liability. Do not show it as cash at bank.' }
  ], EL, 'Meena Traders is a made-up business. Put each item in one of the six classes; the reason appears at once.');

  /* 2 · current or non-current */
  var CN = ['Current asset', 'Non-current asset', 'Current liability', 'Non-current liability'];
  SIM.curnc = quiz('cn', [
    { q: 'Stock of goods held by Arjun Stores.', a: 0, w: 'Goods will be sold within the operating cycle: current asset.' },
    { q: 'Land and building used for the shop.', a: 1, w: 'Held for use over many years, not for sale: non-current (tangible) asset.' },
    { q: 'Debtors for goods sold on 30 days’ credit.', a: 0, w: 'They will pay within a year: current asset (trade receivables).' },
    { q: 'Bills payable due in three months.', a: 2, w: 'Payable within 12 months: current liability (trade payables).' },
    { q: 'Loan from a bank repayable after six years.', a: 3, w: 'Payable after more than 12 months: non-current liability.' },
    { q: 'Balance at bank.', a: 0, w: 'Cash and bank balances are current assets.' },
    { q: 'Furniture and fittings of the shop.', a: 1, w: 'Used for years: non-current asset.' },
    { q: 'Creditors for goods bought on credit.', a: 2, w: 'Payable within the operating cycle: current liability.' },
    { q: 'Insurance paid in advance for next year (prepaid).', a: 0, w: 'The benefit will be received within a year: current asset.' },
    { q: 'Wages outstanding at the year end.', a: 2, w: 'Owed to workers and payable soon: current liability.' },
    { q: 'Goodwill bought when taking over another shop.', a: 1, w: 'An intangible non-current asset.' },
    { q: 'Bank overdraft.', a: 2, w: 'Repayable on demand: current liability.' },
    { q: 'Shares of another company bought to hold for five years.', a: 1, w: 'Long-term investment: non-current asset.' },
    { q: 'Bills receivable due in 60 days.', a: 0, w: 'Will be collected within the year: current asset.' },
    { q: 'The ₹40,000 instalment of a long-term loan that falls due in the next 12 months.', a: 2, w: 'The trap: the part of a long-term loan due within 12 months is a current liability; the rest stays non-current.' },
    { q: 'A computer used in the office.', a: 1, w: 'Used for several years: non-current asset.' }
  ], CN, 'Arjun Stores is a made-up business. The test is time: will it be realised or paid within 12 months (or the operating cycle)?');

  /* 3 · capital or revenue expenditure */
  var CR = ['Capital expenditure', 'Revenue expenditure'];
  SIM.capex = quiz('cx', [
    { q: 'Purchase of a delivery van.', a: 0, w: 'A non-current asset used for years.' },
    { q: 'Petrol for the delivery van.', a: 1, w: 'Used up in running the van this year.' },
    { q: 'Repairs to an old machine.', a: 1, w: 'Repairs only maintain the machine’s working condition.' },
    { q: 'Wages paid to the firm’s own workers for installing a new machine.', a: 0, w: 'Wages are normally revenue, but these bring the new machine into use, so they are added to its cost.' },
    { q: 'Freight paid on a new machine.', a: 0, w: 'Part of the cost of bringing the asset to its place of use.' },
    { q: 'Freight paid on goods bought for resale.', a: 1, w: 'Part of the cost of goods traded this year (freight inward is a direct expense).' },
    { q: 'Goods purchased for resale.', a: 1, w: 'Used up in earning this year’s sales.' },
    { q: 'Legal fees and stamp duty paid for buying land.', a: 0, w: 'Part of the cost of acquiring the land.' },
    { q: 'Routine whitewashing of the office.', a: 1, w: 'Maintenance with benefit for the year only.' },
    { q: 'Adding a new floor to the shop building.', a: 0, w: 'Extends the asset and increases earning capacity.' },
    { q: 'Insurance premium on the building.', a: 1, w: 'Benefit for one year.' },
    { q: 'Overhaul of a second-hand machine just bought, before first use.', a: 0, w: 'Needed to make the newly bought asset ready for use: added to its cost.' },
    { q: 'Salaries of the office staff.', a: 1, w: 'A recurring cost of the period.' },
    { q: 'Replacing a truck engine, which adds five years to its life.', a: 0, w: 'Increases the life of the asset beyond the year: capital. A normal repair would be revenue.' },
    { q: 'Electricity bill of the shop.', a: 1, w: 'Used up in this period.' }
  ], CR, 'Test: does the benefit last beyond the year, or does it bring a non-current asset into use or improve it? Then it is capital.');

  /* 4 · users and their needs */
  SIM.users = quiz('us', [
    { q: 'Owner of Meena Traders: what does she mainly want to know?', o: ['The profit earned and the safety of her capital', 'The GST on each sale', 'The bonus of each worker', 'The price of competing goods'], a: 0, w: 'Internal user. The owner looks at profit, return on capital and growth.' },
    { q: 'Management (the store manager): what does it mainly need?', o: ['Information to plan, control costs and decide', 'Only the tax paid', 'The interest rate on deposits', 'Nothing: managers do not use accounts'], a: 0, w: 'Internal user. Managers need cost and performance data for day-to-day decisions.' },
    { q: 'A bank asked for a five-year loan: what does it look at?', o: ['Ability to pay interest and repay the loan, and the security', 'The owner’s family background', 'Only the cash sales of one day', 'The number of employees'], a: 0, w: 'External user. Lenders look at solvency, profitability and security.' },
    { q: 'A supplier giving goods on 60 days’ credit: what does he check?', o: ['Whether the firm can pay its short-term dues on time', 'The firm’s long-term plans for ten years', 'The firm’s advertisement design', 'The salary of the owner’s son'], a: 0, w: 'External user. Trade creditors look at short-term liquidity.' },
    { q: 'Tax authorities: what do they need?', o: ['Correct profit for income tax and sales and purchases for GST', 'The colour of the shop', 'The owner’s personal savings', 'Customer feedback'], a: 0, w: 'External user. They check that taxes are worked out and paid correctly.' },
    { q: 'An investor thinking of buying shares in a company: what matters most?', o: ['Profitability and future earning capacity', 'The office address only', 'The number of holidays', 'Last week’s petty cash'], a: 0, w: 'External user. Investors compare return and risk.' },
    { q: 'Employees and their union: what do they want?', o: ['Profit and stability, for wages, bonus and job security', 'The tax rates of other countries', 'The owner’s drawings only', 'The market price of land nearby'], a: 0, w: 'Employees are external users in most books (NCERT lists labour unions among them). They use profit to argue for bonus and job security.' },
    { q: 'Customers buying a car from a dealer: what do they look for?', o: ['That the firm will last to give service and spare parts', 'The dealer’s bank overdraft limit only', 'The dealer’s electricity bill', 'The dealer’s income tax return'], a: 0, w: 'External user. Customers want continuity of supply and service.' },
    { q: 'A researcher studying the retail sector: what does she use?', o: ['Published accounts as data for analysis', 'Private bank passwords', 'Only advertisements', 'Nothing from accounts'], a: 0, w: 'External user. Researchers use accounting data for studies.' },
    { q: 'Which of these is an internal user?', o: ['The sales manager', 'A bank', 'A supplier', 'The GST department'], a: 0, w: 'Owners and managers are internal users; the rest deal with the business from outside.' }
  ], null, 'Pick the need that the user mainly looks for. Names are made up.');

  /* 5 · income, profit, gain or loss */
  SIM.pgl = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 8px">Meena Traders (made up). Move the sliders: the lab separates revenue, expenses, the gain or loss on selling an old asset, and the profit.</p>' +
        slider('pa', 'Sales (revenue)', 0, 1000000, 10000) + slider('pc', 'Cost of goods sold', 0, 1000000, 10000) + slider('pe', 'Rent, salaries and other expenses', 0, 300000, 5000) +
        slider('pb', 'Old furniture: book value', 0, 100000, 5000) + slider('ps', 'Old furniture: sale price', 0, 100000, 5000) + '<div class="oc-out" id="o-pgl"></div>';
    },
    update: function () {
      var o = $('#o-pgl'); if (!o) return;
      var gp = S.pa - S.pc, op = gp - S.pe, gl = S.ps - S.pb, np = op + gl;
      var rows = [['Sales (revenue)', grp(S.pa)], ['Less: cost of goods sold', '(' + grp(S.pc) + ')'], [gp >= 0 ? 'Gross profit' : 'Gross loss', grp(gp)], ['Less: other expenses', '(' + grp(S.pe) + ')'], [op >= 0 ? 'Profit from operations' : 'Loss from operations', grp(op)],
        [gl > 0 ? 'Add: gain on sale of furniture' : gl < 0 ? 'Less: loss on sale of furniture' : 'Gain or loss on furniture', gl < 0 ? '(' + grp(-gl) + ')' : grp(gl)], [np >= 0 ? 'Net profit' : 'Net loss', grp(np)]];
      o.innerHTML = tb(['Statement', '₹'], rows, [1], [2, 6]) +
        '<div class="oc-eq" style="margin-top:10px">Gain or loss on furniture = ' + grp(S.ps) + ' − ' + grp(S.pb) + ' = ' + (gl >= 0 ? '' : '−') + grp(Math.abs(gl)) + (gl > 0 ? ' (gain)' : gl < 0 ? ' (loss)' : ' (neither)') + '</div>' +
        '<div class="' + (np >= 0 ? 'oc-good' : 'oc-alert') + '">' + (np >= 0 ? 'Net profit ' + inr(np) + ': revenues of the period exceed the related expenses and losses.' : 'Net loss ' + inr(-np) + ': expenses and losses exceed revenues.') + '</div>' +
        '<p class="oc-small">Read it: the furniture sale price ' + inr(S.ps) + ' is not revenue, because selling furniture is not Meena Traders’ ordinary business. Only the difference from book value is a ' + (gl >= 0 ? 'gain' : 'loss') + '. Income, the increase in the wealth of the business, is the net profit here.</p>';
    }
  };

  /* 6 · trade and cash discount */
  SIM.disc = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 8px">Meena Traders sells goods on credit to Arjun Stores (both made up).</p>' +
        slider('dl', 'List (catalogue) price', 10000, 200000, 5000) + slider('dt', 'Trade discount', 0, 30, 1) + slider('dc', 'Cash discount for payment within 15 days', 0, 10, 1) +
        '<div class="oc-ctl"><label>Payment</label>' + pills('dw', [[1, 'paid within 15 days'], [0, 'paid after 15 days']], S.dw) + '</div><div class="oc-ctl"><label>Books of</label>' + pills('dv', [['seller', 'Meena Traders (seller)'], ['buyer', 'Arjun Stores (buyer)']], S.dv, 'or') + '</div><div class="oc-out" id="o-disc"></div>';
    },
    update: function () {
      var o = $('#o-disc'); if (!o) return;
      var td = Math.round(S.dl * S.dt) / 100, inv = S.dl - td, cd = S.dw ? Math.round(inv * S.dc) / 100 : 0, cash = inv - cd, sel = S.dv !== 'buyer', E;
      var rows = [['List price', grp(S.dl)], ['Less: trade discount ' + S.dt + '%', '(' + grp(td) + ')'], ['Invoice price: recorded in the books', grp(inv)], ['Less: cash discount ' + (S.dw ? S.dc + '% of ' + grp(inv) : 'not allowed (paid late)'), '(' + grp(cd) + ')'], ['Cash paid', grp(cash)]];
      if (sel) E = [{ d: '', dr: [['Arjun Stores A/c', inv]], cr: [['Sales A/c', inv]], n: 'Being goods sold on credit at list price ₹' + grp(S.dl) + (S.dt ? ' less ' + S.dt + '% trade discount' : '') }, { d: '', dr: [['Cash A/c', cash]].concat(cd > 0 ? [['Discount Allowed A/c', cd]] : []), cr: [['Arjun Stores A/c', inv]], n: 'Being cash received' + (cd > 0 ? ' and cash discount allowed' : ' (no discount: paid after the period)') }];
      else E = [{ d: '', dr: [['Purchases A/c', inv]], cr: [['Meena Traders A/c', inv]], n: 'Being goods bought on credit' + (S.dt ? ' less ' + S.dt + '% trade discount' : '') }, { d: '', dr: [['Meena Traders A/c', inv]], cr: [['Cash A/c', cash]].concat(cd > 0 ? [['Discount Received A/c', cd]] : []), n: 'Being payment made' + (cd > 0 ? ' and cash discount received' : ' (no discount: paid after the period)') }];
      o.innerHTML = tb(['Invoice and payment', '₹'], rows, [1], [2, 4]) + '<p style="margin:12px 0 6px"><b>How it is recorded (Chapter 3 looks at journal entries in full)</b></p>' + jt(E) +
        '<div class="oc-good">Trade discount ' + inr(td) + ' is not recorded anywhere. ' + (cd > 0 ? 'Cash discount ' + inr(cd) + ' is recorded as ' + (sel ? 'discount allowed, an expense of the seller.' : 'discount received, an income of the buyer.') : S.dw ? 'Cash discount is 0% here, so there is no discount entry.' : 'No cash discount: the payment was late, so the full ' + inr(inv) + ' is paid.') + '</div>';
    }
  };

  var SIMS = [
    { id: 'classify', icon: '🗂️', title: 'Asset, liability, capital, drawings, revenue or expense?', desc: 'Seventeen items from a made-up trader. Put each in its class and see the reason, including the drawings and overdraft traps.' },
    { id: 'curnc', icon: '⏳', title: 'Current or non-current?', desc: 'Sixteen assets and liabilities to sort by the 12-month test, with intangible assets and the loan instalment trap.' },
    { id: 'capex', icon: '🔧', title: 'Capital or revenue expenditure?', desc: 'Fifteen spends, from petrol to installation wages and a new engine: decide by how long the benefit lasts.' },
    { id: 'users', icon: '👥', title: 'Match the user to the need', desc: 'Owners, managers, banks, suppliers, tax authorities, investors, employees, customers and researchers: what each one looks for.' },
    { id: 'pgl', icon: '📈', title: 'Revenue, expense, gain, loss and profit', desc: 'Move sales, costs and the sale of old furniture: see gross profit, the gain or loss on the asset and net profit.' },
    { id: 'disc', icon: '🏷️', title: 'Trade discount and cash discount', desc: 'Set the list price and both discounts, pay on time or late: see the invoice, the cash paid and the entries in the seller’s or buyer’s books.' }
  ];

  /* ------------------------------------------------------------------ cards */
  var CARDS = [
    ['What is accounting?', 'Identifying, measuring, recording, classifying, summarising, analysing, interpreting and communicating financial information to users for decisions.'],
    ['Bookkeeping or accounting: which is wider?', 'Accounting. Bookkeeping is only recording and classifying; accounting goes on to summarise, analyse, interpret and communicate.'],
    ['Two main types of accounting information', 'About profit or loss (income statement, for a period) and about financial position (balance sheet, on a date).'],
    ['Four core objectives of accounting', 'Keep systematic records, find profit or loss, show financial position, give information to users.'],
    ['Name two limitations of accounting', 'Records only money items; uses historical cost and ignores price changes (also: estimates, window dressing).'],
    ['Internal users', 'Owners and management.'],
    ['What does a bank (lender) look for?', 'Ability to pay interest and repay the loan, and the security available.'],
    ['Four qualitative characteristics', 'Reliability, relevance, understandability, comparability.'],
    ['Accounts reach the bank two years late: which quality fails?', 'Relevance (timeliness).'],
    ['Capital formula', 'Capital = Assets − Liabilities.'],
    ['Closing capital', 'Opening capital + Additional capital + Profit − Drawings.'],
    ['Owner pays personal insurance from business cash', 'Drawings, not an expense.'],
    ['Current or non-current: bank overdraft?', 'Current liability.'],
    ['Installation wages for a new machine', 'Capital expenditure: added to the cost of the machine.'],
    ['Profit or gain: sale of old furniture above book value?', 'Gain, from an event incidental to the business.'],
    ['Purchases include…', 'Cash and credit purchases of goods for resale or production, not assets bought for use.'],
    ['Debtor and creditor', 'A debtor owes the business; the business owes a creditor.'],
    ['Which discount is recorded in the books?', 'Cash discount only. Trade discount is deducted on the invoice and never recorded.']
  ];

  /* ------------------------------------------------------------------ tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks + '/' + ANA.theory : '12/80', 'unit marks (with Chapter 2)'], [T.length, 'topics'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 1 gives you the words of accounting. Almost every later chapter uses them: if you can say exactly what an asset, a liability, capital, drawings, revenue and expense are, recording transactions in Chapter 3 becomes easy. The theory parts (objectives, users, qualities) are easy marks in short answers.</p>' +
      '<ol class="oc-steps"><li><b>Meaning and process.</b> Learn the definition and the steps in order: identify, measure, record, classify, summarise, analyse, interpret, communicate.</li>' +
      '<li><b>Information.</b> The two types of accounting information, the objectives and the role of accounting, advantages and limitations.</li>' +
      '<li><b>Users and qualities.</b> Each user with its need; reliability, relevance, understandability and comparability. Use the matching lab.</li>' +
      '<li><b>Basic terms.</b> Work through the four term topics, then the classification labs until you can sort any item without thinking.</li>' +
      '<li><b>Discount.</b> Trade against cash discount, with the discount lab. Then do the memory cards.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Capital = Assets − Liabilities', 'the owner’s claim'], ['Closing capital = Opening + Additional + Profit − Drawings', 'how capital moves'], ['Gross profit = Sales − Cost of goods sold', 'profit on trading'], ['Within 12 months: current', 'the test for assets and liabilities'], ['Long benefit: capital expenditure', 'one year only: revenue expenditure'], ['Trade discount: not recorded', 'cash discount: recorded']].map(function (x) { return '<div class="oc-card"><div class="oc-eq">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Unit 1 is theory-heavy</h3><p>This chapter and Chapter 2 together make ' + esc(ANA ? ANA.unit_name : 'Unit 1') + ', worth ' + (ANA ? ANA.unit_marks : 12) + ' of the ' + (ANA ? ANA.theory : 80) + ' theory marks. Expect MCQs, assertion-reason, definitions and 3 or 4-mark short answers.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Practice</span><h3 style="margin-top:8px">Six labs</h3><p>Four checkers that sort items and match users, a profit and gain calculator, and a discount calculator that also shows the entries. Names and figures are made up for practice.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], sim = SIMS.filter(function (s) { return s.id === t.lab; })[0], k = T.indexOf(t);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (k + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the lab: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Rules, formats and formulas</h3>' + tb(['Rule, term or formula', 'When to use it'], t.f.map(function (f) { return ['<b style="color:var(--navy)">' + esc(f[0]) + '</b>', esc(f[1])]; })) +
      '<h3 class="oc-sub">✏️ Worked examples</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + esc(e.q) + '</b></p><div style="margin-top:8px">' + e.a + '</div></div>'; }).join('') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-card" style="margin-top:18px"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (k > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[k - 1].id + '">← Previous topic</button>' : '') + (k < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[k + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var terms = [['Entity', 'a thing with a definite individual existence; the business is separate from its owner', 'Meena Traders, apart from Meena'], ['Business transaction', 'an economic activity that changes the financial position, measured in money', 'goods sold for ₹20,000'], ['Capital', 'amount invested by the owner; a liability of the business towards the owner', 'Meena brings ₹3,00,000'], ['Drawings', 'cash or goods taken by the owner for personal use', 'goods ₹5,000 taken home'], ['Non-current liability', 'payable after 12 months', 'bank loan for 5 years'], ['Current liability', 'payable within 12 months', 'creditors, bills payable, outstanding wages, overdraft'], ['Non-current asset', 'held for long-term use, not for sale: tangible or intangible', 'building, machinery, goodwill, patents'], ['Current asset', 'realised or used within 12 months', 'cash, debtors, stock, prepaid rent'], ['Capital expenditure', 'benefit beyond the year', 'new machine and its installation'], ['Revenue expenditure', 'benefit within the year', 'rent, wages, repairs'], ['Expense', 'cost used up in earning revenue of the period', 'cost of goods sold, salary'], ['Revenue', 'earned from ordinary activities', 'sales, commission received'], ['Income', 'increase in wealth over a period; covers profit and gains', 'net profit for the year'], ['Profit', 'revenues of a period minus related expenses', 'gross profit, net profit'], ['Gain', 'profit from incidental events', 'old van sold above book value'], ['Loss', 'expenses over revenue, or a loss with no benefit', 'goods lost by fire'], ['Purchases', 'goods bought for resale or production, cash and credit', 'grocery bought by a grocer'], ['Sales', 'goods sold, cash and credit', 'grocery sold by a grocer'], ['Goods', 'products the business deals in', 'furniture, for a furniture dealer'], ['Stock', 'goods unsold on a date', 'closing stock on 31 March'], ['Debtor', 'owes money to the business', 'customer who bought on credit'], ['Creditor', 'the business owes money to', 'supplier who sold on credit'], ['Voucher', 'written evidence of a transaction', 'cash memo, invoice, receipt'], ['Trade discount', 'reduction on list price at sale; not recorded', '10% for bulk buying'], ['Cash discount', 'reduction for prompt payment; recorded', '2% if paid within 15 days']];
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every formula, term and difference table of Chapter 1 on one page. Print it or copy it into your notebook.</p>' +
      '<h3 class="oc-sub">Formulas, with when to use them</h3>' + tb(['Formula', 'Use it when'], [['Capital = Assets − Liabilities', 'finding the owner’s claim on a date'], ['Assets = Liabilities + Capital', 'checking a balance sheet (the accounting equation, Chapter 3)'], ['Closing capital = Opening capital + Additional capital + Profit − Drawings', 'capital at the end of a period (use − loss in place of + profit)'], ['Gross profit = Sales − Cost of goods sold', 'profit on trading'], ['Cost of goods sold = Opening stock + Purchases + Direct expenses − Closing stock', 'the expense matched with sales'], ['Net profit = Gross profit + Other incomes and gains − Other expenses and losses', 'final result of the period'], ['Gain or loss on sale of asset = Sale price − Book value', 'old asset sold'], ['Invoice price = List price − Trade discount', 'the amount recorded for a sale or purchase'], ['Cash discount = Amount settled × rate', 'payment within the discount period']].map(function (r) { return ['<span class="oc-mono" style="font-weight:600;color:var(--navy)">' + esc(r[0]) + '</span>', esc(r[1])]; })) +
      '<h3 class="oc-sub">Basic accounting terms</h3>' + tb(['Term', 'Meaning', 'Example'], terms.map(function (r) { return ['<b>' + esc(r[0]) + '</b>', esc(r[1]), esc(r[2])]; })) +
      '<h3 class="oc-sub">Classification of assets and liabilities</h3>' + tb(['Group', 'Sub-group', 'Examples'], [['Assets', 'Non-current: tangible', 'land, building, plant and machinery, furniture, vehicles'], ['', 'Non-current: intangible', 'goodwill (purchased), patents, trademarks, copyrights, software'], ['', 'Non-current: investments', 'shares or bonds held for the long term'], ['', 'Current', 'cash, bank, debtors, bills receivable, stock, prepaid expenses, short-term investments'], ['Liabilities', 'Non-current', 'long-term loans, debentures (companies)'], ['', 'Current', 'creditors, bills payable, outstanding expenses, bank overdraft, short-term loans, loan instalment due within 12 months'], ['Capital', 'owner’s equity', 'capital introduced + profit − drawings']]) +
      '<h3 class="oc-sub">Difference tables</h3>' + tb(['Basis', 'Capital expenditure', 'Revenue expenditure'], [['Benefit', 'more than one year', 'within the year'], ['Purpose', 'acquire, extend or improve a non-current asset', 'run the business, maintain assets'], ['Recurring', 'usually not', 'usually yes'], ['Shown in', 'balance sheet (as part of the asset)', 'trading or profit and loss account'], ['Example', 'machinery and its installation', 'repairs, wages, rent']]) +
      '<div style="height:12px"></div>' + tb(['Basis', 'Trade discount', 'Cash discount'], [['Allowed for', 'bulk buying or trade custom', 'prompt payment'], ['Allowed on', 'list price, at the time of sale', 'amount payable, at the time of payment'], ['Recorded in books', 'no: goods recorded at invoice price', 'yes: discount allowed or received'], ['Shown', 'as a deduction on the invoice', 'in the profit and loss account']]) +
      '<div style="height:12px"></div>' + tb(['Basis', 'Profit', 'Gain'], [['Arises from', 'ordinary activities of the business', 'events incidental to the business'], ['Regularity', 'regular', 'occasional'], ['Example', 'profit on sale of goods', 'land sold above its book value']]) +
      '<h3 class="oc-sub">Users and qualities</h3>' + tb(['User', 'Type', 'Main need'], T[4].f.map(function (f) { var p = f[1].split(': '); return ['<b>' + esc(f[0]) + '</b>', esc(p.length > 1 ? p[0] : ''), esc(p.length > 1 ? p.slice(1).join(': ') : f[1])]; })) +
      '<div style="height:12px"></div>' + tb(['Quality', 'Means'], T[5].f.map(function (f) { return ['<b>' + esc(f[0]) + '</b>', esc(f[1])]; })) +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Decide first, then tap or move a slider and check. Each lab targets a point students often get wrong and shows the working. All names and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    SIM[cur.id].update();
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, LC = L.chapters || {}, tot = ANA.theory || 80;
    var bars = (ANA.units || []).map(function (u) {
      var me = u.n === ANA.unit_n;
      return '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:10px;font-size:14px;flex-wrap:wrap"><span>' + (me ? '<b>' + esc(u.name) + '</b> <span class="oc-tag or">this chapter’s unit</span>' : esc(u.name)) + '</span><b>' + u.marks + ' of ' + tot + '</b></div><div style="height:12px;background:#eee8da;border-radius:99px;overflow:hidden;margin-top:4px"><div style="height:100%;width:' + Math.min(100, u.marks / tot * 100) + '%;background:' + (me ? 'var(--or)' : 'var(--navy)') + '"></div></div></div>';
    }).join('');
    var chs = (ANA.unit_chapters || []).map(function (c) { var id = 'ch' + c.n, me = id === ANA.chapter, url = LC[id]; return '<li>' + (me ? '<b>Chapter ' + c.n + ': ' + esc(c.title) + '</b> (this page)' : url ? '<a href="' + url + '">Chapter ' + c.n + ': ' + esc(c.title) + '</a>' : 'Chapter ' + c.n + ': ' + esc(c.title) + ' (coming soon)') + '</li>'; }).join('');
    var html = '<h2 class="oc-sec">Exam weight: how much this chapter counts</h2><p class="oc-lead">Class 11 has no board exam. Your school sets the annual paper on the CBSE course structure for Accountancy (055): a theory paper of ' + tot + ' marks (3 hours) and a project of ' + ANA.project + ' marks.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">This unit</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + '</div><p>of ' + tot + ' theory marks for ' + esc(ANA.unit_name) + ' (' + esc(ANA.part) + ')</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Theory paper</span><div class="oc-big" style="margin-top:8px">' + tot + '</div><p>marks, 3 hours, set by your school</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Project</span><div class="oc-big" style="margin-top:8px">' + ANA.project + '</div><p>marks for project work</p></div></div>' +
      '<h3 class="oc-sub">📊 Marks by unit (CBSE 2025-26)</h3><div class="oc-card">' + bars + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter, and each school sets its own Class 11 paper. So the ' + ANA.unit_marks + ' marks are shared by all the chapters of this unit; treat them as a guide, and ask your teacher for your school’s blueprint.</p>' +
      '<h3 class="oc-sub">Chapters that share these ' + ANA.unit_marks + ' marks</h3><ul class="oc-list">' + chs + '</ul>' +
      '<h3 class="oc-sub">Question typology (suggested by CBSE)</h3>' + tb(['Type of question', 'Marks', 'Share'], (ANA.typology || []).map(function (t) { return [esc(t.type), String(t.marks), t.pct + '%']; }), [1, 2]) +
      '<h3 class="oc-sub">Project work (' + ANA.project + ' marks): the options</h3><ol class="oc-list" style="padding-left:20px">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
      '<p class="oc-note">Unit 1 is mostly theory, so it carries many of the remembering and understanding marks. Chapter 1 terms are also tested indirectly all year: a wrong idea of capital, drawings or current liabilities costs marks in the practical chapters too.</p>' +
      '<h3 class="oc-sub">🏋️ Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where commerce with accountancy can lead: CA, CMA, CS, B.Com, BBA and more.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer aloud, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Chapter 1</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    var li = function (a, m) { return a.map(function (t) { return '<li>' + m + ' ' + esc(t) + '</li>'; }).join(''); };
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Chapter 1 marks come from exact words. Examiners look for the key term (for example “for personal use” in drawings, “within 12 months” in current) and one example. Write in points, not paragraphs.</p>' +
      '<h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' + ['The definition of accounting and the steps of the process in order.', 'The two types of accounting information and the statement that gives each.', 'Four objectives, five advantages and five limitations, each with one line.', 'Internal and external users with the need of each.', 'The four qualitative characteristics with one example of each failing.', 'Every basic term in the syllabus with a one-line definition and an example.', 'Difference tables: capital and revenue expenditure; trade and cash discount; profit and gain; bookkeeping and accounting.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">How to score</span><ul class="oc-list" style="margin-top:10px">' + li(['Difference questions: draw a table with a “Basis” column and give at least three bases for 3 marks.', 'Definitions: one sentence with the key words, then an example from a business.', 'Users: always write the need next to the user; a bare list loses marks.', 'Numericals on capital or discount: show the working line by line with ₹ and Indian commas (₹1,25,000).', 'Assertion-reason: check each statement on its own first, then whether the reason explains the assertion.', 'Where an entry is shown, write “Dr” on the debit line, “To” on the credit line and a narration in brackets.'], '✅') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Common traps</span><ul class="oc-list" style="margin-top:10px">' + li(['Drawings treated as an expense.', 'Bank overdraft shown as an asset.', 'Installation wages for a new machine called revenue expenditure.', 'Sale of old furniture counted as sales.', 'Trade discount recorded in the books.', 'Cash discount worked out on the list price.', 'Profit, gain and income used as if they meant the same.', 'Writing “to earn profit” as an objective of accounting.'], '⚠️') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 and 2', 'Topics 1 to 4: meaning, information, objectives and role, advantages and limitations. Write the lists from memory, then check.'], ['Day 3', 'Topics 5 and 6: users and qualities. Do the matching lab twice.'], ['Days 4 and 5', 'Topics 7 to 10: the basic terms. Do the three classification labs until you get every item right first time.'], ['Days 6 and 7', 'Topic 11: discount, with the discount lab and the profit lab. Then all the memory cards, and a timed set of ten short answers.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Looking ahead: in Class 12 the same terms are used for partnership firms and companies, where capital is shared among partners or raised through shares.</p>';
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
    if (d.act) { var sm = SIM[state.sim]; if (sm && sm.act) sm.act(d.act); return rerender(); }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = FMT[k] ? FMT[k](S[k]) : S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
