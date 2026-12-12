/* Accountancy Studio (Class 11) · Chapter 7 · Depreciation, Provisions and Reserves (members).
   Topics, formats and rules, six labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 2: Accounting Process): depreciation, meaning, features, need, causes and factors;
   depletion and amortisation; straight line and written down value methods (excluding change of method); difference and advantages;
   recording by charging to the asset account and by creating a provision for depreciation / accumulated depreciation account;
   disposal of an asset (through the asset account or an asset disposal account); provisions, reserves and their difference;
   revenue, capital, general, specific and secret reserves; capital vs revenue reserve; reserve vs reserve fund.
   Accounting year: 1 April to 31 March. Amounts are rounded to the nearest rupee. Names and figures are made up for practice. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = function (s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); };
  /* Indian digit grouping: 1,25,000 */
  function grp(n) { n = Math.round(Math.abs(+n || 0)); var s = String(n); if (s.length <= 3) return s; return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3); }
  function inr(n) { n = Math.round(+n || 0); return (n < 0 ? '−' : '') + '₹' + grp(n); }
  function tex(t, plain) { return '<span class="oc-tex" data-tex="' + esc(t).replace(/"/g, '&quot;') + '">' + esc(plain) + '</span>'; }
  function sum(a, i) { return a.reduce(function (s, x) { return s + (+x[i] || 0); }, 0); }
  function nz(i) { return function (x) { return x && (+x[i] || 0) !== 0; }; }

  /* ------------------------------------------------------------------ table builders (cells: number = amount, string = trusted html) */
  function cell(c, tag) {
    if (typeof c === 'number') return '<' + tag + ' style="text-align:right;white-space:nowrap">' + (c < 0 ? '−' : '') + grp(c) + '</' + tag + '>';
    return '<' + tag + '>' + (c == null ? '' : c) + '</' + tag + '>';
  }
  function tbl(head, rows, minw) {
    return '<div class="oc-scroll"><table class="oc-tbl"' + (minw ? ' style="min-width:' + minw + 'px"' : '') + '><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { var cs = r.c || r; return '<tr' + (r.tot ? ' style="font-weight:700;background:#faf6ec"' : '') + '>' + cs.map(function (c) { return cell(c, 'td'); }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  /* journal: [{d, dr:[[account, amount]], cr:[[account, amount]], n: narration}] */
  function J(es) {
    var rows = [];
    es.forEach(function (e) {
      var dr = e.dr.filter(nz(1)), cr = e.cr.filter(nz(1)); if (!dr.length) return;
      dr.forEach(function (x, i) { rows.push([i ? '' : '<span style="white-space:nowrap">' + e.d + '</span>', x[0] + ' <b>Dr.</b>', '', x[1], '']); });
      cr.forEach(function (x) { rows.push(['', '<span style="padding-left:22px;display:inline-block">To ' + x[0] + '</span>', '', '', x[1]]); });
      if (e.n) rows.push(['', '<i class="oc-small">(' + e.n + ')</i>', '', '', '']);
    });
    return tbl(['Date', 'Particulars', 'L.F.', 'Dr (₹)', 'Cr (₹)'], rows, 520);
  }
  /* ledger account in T form, one block per year: blocks [{dr:[[date, particulars, amount]], cr:[...]}] */
  function LA(title, blocks) {
    var h = '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl" style="min-width:600px"><tr><th colspan="6" style="text-align:left;font-size:12px">' + title + '</th></tr><tr><th>Dr. Date</th><th>Particulars</th><th style="text-align:right">₹</th><th>Date</th><th>Particulars</th><th style="text-align:right">Cr. ₹</th></tr>';
    blocks.forEach(function (b) {
      var dr = b.dr.filter(nz(2)), cr = b.cr.filter(nz(2)), n = Math.max(dr.length, cr.length), i;
      for (i = 0; i < n; i++) { var d = dr[i] || ['', '', ''], c = cr[i] || ['', '', '']; h += '<tr>' + ['<span style="white-space:nowrap">' + d[0] + '</span>', d[1], d[2] === '' ? '' : d[2], '<span style="white-space:nowrap">' + c[0] + '</span>', c[1], c[2] === '' ? '' : c[2]].map(function (x) { return cell(x, 'td'); }).join('') + '</tr>'; }
      h += '<tr style="font-weight:700;background:#faf6ec">' + ['', '', sum(dr, 2), '', '', sum(cr, 2)].map(function (x) { return cell(x, 'td'); }).join('') + '</tr>';
    });
    return h + '</table></div>';
  }

  /* ------------------------------------------------------------------ worked tables used in topics and the formats tab */
  var SCHED_SLM = tbl(['Year ending', 'Opening book value (₹)', 'Depreciation (₹)', 'Closing book value (₹)'], [['31 Mar 2024', 200000, 30000, 170000], ['31 Mar 2025', 170000, 30000, 140000], ['31 Mar 2026', 140000, 30000, 110000], ['31 Mar 2027', 110000, 30000, 80000], ['31 Mar 2028', 80000, 30000, 50000], ['31 Mar 2029', 50000, 30000, 20000], { tot: 1, c: ['Total', '', 180000, 'scrap value 20,000'] }]);
  var SCHED_WDV = tbl(['Year ending', 'Opening book value (₹)', 'Depreciation at 20% (₹)', 'Closing book value (₹)'], [['31 Mar 2024', 200000, 40000, 160000], ['31 Mar 2025', 160000, 32000, 128000], ['31 Mar 2026', 128000, 25600, 102400], { tot: 1, c: ['Total', '', 97600, ''] }]);
  var CMP_REP = tbl(['Year', 'SLM depreciation', 'Repairs', 'SLM total charge', 'WDV depreciation (30%)', 'Repairs', 'WDV total charge'], [['1', 20000, 2000, 22000, 30000, 2000, 32000], ['2', 20000, 9000, 29000, 21000, 9000, 30000], ['3', 20000, 16000, 36000, 14700, 16000, 30700]], 640);
  var REC_J1 = J([{ d: '2023 Apr 1', dr: [['Machinery A/c', 100000]], cr: [['Bank A/c', 100000]], n: 'Being machinery bought by cheque' },
    { d: '2024 Mar 31', dr: [['Depreciation A/c', 10000]], cr: [['Machinery A/c', 10000]], n: 'Being depreciation charged at 10% on cost' },
    { d: '2024 Mar 31', dr: [['Profit and Loss A/c', 10000]], cr: [['Depreciation A/c', 10000]], n: 'Being depreciation transferred to the Profit and Loss Account' }]);
  var REC_L1 = LA('Machinery Account (charging depreciation to the asset account)', [
    { dr: [['2023 Apr 1', 'To Bank A/c', 100000]], cr: [['2024 Mar 31', 'By Depreciation A/c', 10000], ['2024 Mar 31', 'By Balance c/d', 90000]] },
    { dr: [['2024 Apr 1', 'To Balance b/d', 90000]], cr: [['2025 Mar 31', 'By Depreciation A/c', 10000], ['2025 Mar 31', 'By Balance c/d', 80000]] }]);
  var REC_J2 = J([{ d: '2024 Mar 31', dr: [['Depreciation A/c', 10000]], cr: [['Provision for Depreciation A/c', 10000]], n: 'Being depreciation credited to the provision account' },
    { d: '2024 Mar 31', dr: [['Profit and Loss A/c', 10000]], cr: [['Depreciation A/c', 10000]], n: 'Being depreciation transferred to the Profit and Loss Account' }]);
  var REC_L2 = LA('Machinery Account (provision method: stays at cost)', [
    { dr: [['2023 Apr 1', 'To Bank A/c', 100000]], cr: [['2024 Mar 31', 'By Balance c/d', 100000]] },
    { dr: [['2024 Apr 1', 'To Balance b/d', 100000]], cr: [['2025 Mar 31', 'By Balance c/d', 100000]] }]) +
    LA('Provision for Depreciation Account', [
      { dr: [['2024 Mar 31', 'To Balance c/d', 10000]], cr: [['2024 Mar 31', 'By Depreciation A/c', 10000]] },
      { dr: [['2025 Mar 31', 'To Balance c/d', 20000]], cr: [['2024 Apr 1', 'By Balance b/d', 10000], ['2025 Mar 31', 'By Depreciation A/c', 10000]] }]);
  var DISP_J = J([{ d: '2024 Sep 30', dr: [['Depreciation A/c', 5000]], cr: [['Provision for Depreciation A/c', 5000]], n: 'Being depreciation for 6 months to the date of sale' },
    { d: '2024 Sep 30', dr: [['Asset Disposal A/c', 100000]], cr: [['Machinery A/c', 100000]], n: 'Being the cost of the machine sold transferred' },
    { d: '2024 Sep 30', dr: [['Provision for Depreciation A/c', 25000]], cr: [['Asset Disposal A/c', 25000]], n: 'Being accumulated depreciation on the machine sold transferred' },
    { d: '2024 Sep 30', dr: [['Bank A/c', 70000]], cr: [['Asset Disposal A/c', 70000]], n: 'Being the machine sold' },
    { d: '2024 Sep 30', dr: [['Profit and Loss A/c', 5000]], cr: [['Asset Disposal A/c', 5000]], n: 'Being loss on sale transferred' }]);
  var DISP_L = LA('Asset Disposal Account', [{ dr: [['2024 Sep 30', 'To Machinery A/c', 100000]], cr: [['2024 Sep 30', 'By Provision for Depreciation A/c', 25000], ['2024 Sep 30', 'By Bank A/c', 70000], ['2024 Sep 30', 'By Profit and Loss A/c (loss)', 5000]] }]);
  var DISP_A = J([{ d: '2024 Sep 30', dr: [['Depreciation A/c', 5000]], cr: [['Machinery A/c', 5000]], n: 'Being depreciation for 6 months to the date of sale' },
    { d: '2024 Sep 30', dr: [['Bank A/c', 70000]], cr: [['Machinery A/c', 70000]], n: 'Being the machine sold' },
    { d: '2024 Sep 30', dr: [['Profit and Loss A/c', 5000]], cr: [['Machinery A/c', 5000]], n: 'Being loss on sale written off' }]);

  var CMP_SLM = [['Basis of charge', 'Original cost, every year', 'Book value at the start of each year'],
    ['Amount each year', 'Same every year (fixed instalment)', 'Falls every year (reducing balance)'],
    ['Book value', 'Can reach zero or the scrap value exactly', 'Never reaches zero'],
    ['Depreciation plus repairs', 'Rises over the years, as repairs rise', 'Fairly even, as falling depreciation offsets rising repairs'],
    ['Calculation', 'Simple', 'Slightly harder; the rate formula needs roots'],
    ['Suits', 'Assets with steady use and few repairs: leases, patents, furniture', 'Assets that need more repairs as they age, or lose value fast: plant, machinery, vehicles'],
    ['Income tax', 'Not the method used under the Income Tax Act for most assets', 'The method used under the Income Tax Act']];
  var CMP_PR = [['Meaning', 'An amount charged against profit for a known liability or a fall in an asset’s value whose amount cannot be found exactly', 'An amount kept aside out of profit to strengthen the business or meet future needs'],
    ['Nature', 'A charge against profit', 'An appropriation of profit'],
    ['When made', 'Must be made even if there is a loss', 'Made only when there is a profit'],
    ['Effect on profit', 'Reduces net profit', 'Does not reduce net profit; it divides it'],
    ['Purpose', 'To meet a known liability or loss of the current year', 'To strengthen the financial position or meet unknown contingencies'],
    ['Where shown', 'Deducted from the asset concerned, or shown as a liability', 'Shown on the liabilities side under reserves (with capital)'],
    ['Legal need', 'Needed to show a true and fair profit', 'Optional, unless a law or agreement requires a specific reserve'],
    ['Distribution', 'Not available for distribution', 'Can be used for distribution of profit (revenue reserve)']];
  var CMP_CR = [['Source', 'Capital profits: profit on sale of fixed assets, on revaluation, premium on issue of shares', 'Revenue profits from normal operations'],
    ['Purpose', 'Usually required by law or kept for capital losses', 'To strengthen the business or for a stated purpose'],
    ['Use', 'Can be used to write off capital losses or issue bonus shares', 'Can be used for any purpose, including distribution as dividend'],
    ['Distribution as profit', 'Not available', 'Available']];
  var CMP_RF = [['Meaning', 'Profit kept aside in the business', 'A reserve whose amount is invested outside the business in specified securities'],
    ['Where the money is', 'Used in the business itself', 'Held as outside investments, shown as an asset'],
    ['Balance sheet', 'Only the reserve on the liabilities side', 'The reserve fund on the liabilities side and the investment on the assets side']];
  function cmp(head, rows) { return tbl(['Basis'].concat(head), rows.map(function (r) { return ['<b>' + r[0] + '</b>', esc(r[1]), esc(r[2])]; }), 560); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'meaning', icon: '📉', name: 'Depreciation: meaning and features',
      idea: 'A machine, a van or a building gives service for many years, so its cost cannot be charged to the profit of the year it was bought. **Depreciation** is the decline in the value of a fixed tangible asset because of use, passage of time or obsolescence, and in accounting it is the systematic allocation of the depreciable cost of the asset over its useful life. Each year a part of the cost is charged to the Profit and Loss Account and the book value of the asset falls by the same amount. Land is not depreciated, because it does not get used up (except land used for mining, which is depleted).',
      f: [['Depreciation = decline in the book value of a fixed tangible asset', 'the core definition; say “fixed”, “tangible” and “book value”'],
        ['Features: fall in book value; due to use, time or obsolescence; a continuing process; a non-cash expense; a charge against profit; an allocation of cost, not a valuation', 'six features, often asked as a 3-mark theory question'],
        ['Depreciable cost = Cost of the asset − Estimated net residual (scrap) value', 'the total amount to be spread over the useful life']],
      ex: [{ q: 'Which of these are depreciated by Meena Traders: (a) office building, (b) freehold land, (c) delivery van, (d) stock of goods, (e) a patent, (f) a coal mine?', s: ['Building and van are fixed tangible assets used over years: **depreciated**.', 'Freehold land does not wear out: **not depreciated**.', 'Stock of goods is a current asset held for sale: **not depreciated**.', 'A patent is intangible: its cost is **amortised**.', 'A coal mine is a wasting asset: its cost is **depleted**.'] }],
      rules: [['Depreciation is charged only on fixed tangible assets', 'Intangible assets are amortised and natural resources such as mines are depleted. The ideas are the same, the words differ.'],
        ['Depreciation is a non-cash expense', 'Cash went out when the asset was bought; the yearly entry moves no cash. It still reduces profit.'],
        ['Depreciation is an allocation of cost, not a valuation', 'The book value after depreciation need not equal the market value of the asset.'],
        ['Depreciation is charged even in a year of loss', 'It is a cost of earning revenue, so skipping it in a bad year overstates profit and assets.']],
      hooks: [['“Use, Time, Obsolescence”', 'The three reasons value falls: UTO.'], ['“Spread, not spend”', 'Depreciation spreads a cost already spent; no new cash leaves.']],
      mist: ['Charging depreciation on land or on stock of goods.', 'Calling depreciation a provision for replacing the asset; it only allocates past cost.', 'Treating book value after depreciation as the market value.'],
      board: 'MCQ and assertion-reason on the meaning and features (for example “Depreciation is a non-cash expense”), and a 3-mark question listing features.', sim: 'cost' },
    { id: 'need', icon: '🎯', name: 'Need for depreciation and its causes',
      idea: 'Depreciation is charged for four reasons. It **matches** the cost of using the asset with the revenue it helps earn, so profit is correct. It shows the asset at a fair book value, so the balance sheet gives a **true and fair view**. It keeps profit from being overstated, so the owner does not withdraw capital as if it were profit, and the funds kept back help **replace** the asset. And company and tax law require it. The **causes** of depreciation are wear and tear from use or passage of time, expiry of legal rights (a lease or patent ends), obsolescence (a better technology or a change in demand), and abnormal factors such as accidents, fire or floods.',
      f: [['Need: correct profit (matching), true and fair position, retention of funds for replacement, legal and tax requirement', 'four points for a 4-mark “why charge depreciation” question'],
        ['Causes: wear and tear, expiry of legal rights, obsolescence, abnormal factors', 'four causes; give one example of each'],
        ['Profit without depreciation − Depreciation = True profit', 'shows what happens if depreciation is ignored']],
      ex: [{ q: 'Arjun Stores earned revenue of ₹8,00,000; expenses other than depreciation were ₹5,50,000; depreciation on its van is ₹50,000. Show the effect of ignoring depreciation.', s: ['Profit ignoring depreciation = 8,00,000 − 5,50,000 = **₹2,50,000**.', 'True profit = 2,50,000 − 50,000 = **₹2,00,000**.', 'If the owner withdraws ₹2,50,000 thinking it is profit, ₹50,000 of capital leaves the business, and nothing is kept back to replace the van.'] }],
      rules: [['Wear and tear comes from use', 'Some assets lose value just with time even if unused, such as a lease or a building exposed to weather.'],
        ['Obsolescence can make an asset useless while it still works', 'A working machine may be replaced because a newer one is far cheaper to run.'],
        ['Abnormal losses (fire, accident) reduce the asset', 'They are usually shown separately as a loss, not mixed with normal depreciation.']],
      hooks: [['“M, T, R, L”', 'Matching, True and fair, Replacement funds, Law: the four needs.'], ['“Wear, Expire, Old, Accident”', 'The four causes.']],
      mist: ['Writing “depreciation provides cash for replacement”: it only keeps profit from being paid out.', 'Mixing up causes (why value falls) and needs (why we record it).'],
      board: 'Short answers on the need for depreciation and on its causes, each with an example; assertion-reason on obsolescence.', sim: 'sched' },
    { id: 'factors', icon: '⚙️', name: 'Factors affecting the amount of depreciation',
      idea: 'The yearly depreciation depends on four things. **Cost of the asset**: the purchase price plus every cost to bring it to the place and condition for use (freight and cartage, installation, wages paid to install it, trial run, brokerage). **Estimated net residual value**: what you expect to get on disposal at the end of its life, less the cost of disposal (scrap value). **Depreciable cost**: cost less net residual value. **Estimated useful life**: the years (or units of output, or hours) the business expects to use it. The **method** chosen (straight line or written down value) then spreads the depreciable cost.',
      f: [['Cost of asset = Purchase price + freight and cartage + installation + other costs to make it ready for use', 'costs after the asset is in use (running, repairs, yearly insurance) are revenue expenses'],
        ['Depreciable cost = Cost − Net residual value', 'the amount actually spread over the life'],
        ['Net residual value = Expected sale value at the end − Expected cost of removal', 'also called scrap or salvage value'],
        ['Useful life is an estimate, not the physical life', 'set by the business, may be shorter than the asset can last']],
      ex: [{ q: 'Meena Traders bought a machine for ₹3,50,000, paid freight ₹12,000, installation ₹18,000, own workers’ wages for installing it ₹7,000, a trial run ₹5,000, brokerage ₹8,000, and first-year insurance ₹6,000. Scrap value ₹40,000, life 8 years. Find the cost and yearly depreciation.', s: ['Cost = 3,50,000 + 12,000 + 18,000 + 7,000 + 5,000 + 8,000 = **₹4,00,000** (insurance for the first year of running is a revenue expense, not cost).', 'Depreciable cost = 4,00,000 − 40,000 = ₹3,60,000.', 'Yearly depreciation = 3,60,000 ÷ 8 = **₹45,000**.'] }],
      rules: [['Every cost to bring the asset into working condition is capitalised', 'Once the asset is working, costs that keep it running (fuel, repairs, yearly insurance) go to the Profit and Loss Account.'],
        ['Scrap value is deducted before spreading the cost', 'Under WDV the rate itself is set so that the book value reaches about the scrap value; you do not deduct scrap each year.'],
        ['Useful life is the business’s estimate', 'A van may run 15 years, but if the business replaces it after 6, the useful life is 6.']],
      hooks: [['“C, R, D, L”', 'Cost, Residual value, Depreciable cost, Life.'], ['“Ready to use = cost”', 'Everything spent until the asset is ready to use is cost.']],
      mist: ['Adding yearly insurance or annual maintenance to the cost of the asset.', 'Forgetting installation wages paid to one’s own workers.', 'Dividing the full cost, not cost less scrap, by the life under SLM.'],
      board: 'A 3 or 4 mark numerical: find the cost of an asset from a list of payments, then the yearly depreciation; theory on the factors.', sim: 'cost' },
    { id: 'depletion', icon: '⛏️', name: 'Depletion and amortisation',
      idea: 'Two terms do the same job as depreciation for other kinds of assets. **Depletion** is the reduction in value of a wasting (natural resource) asset such as a mine, quarry or oil well, as the resource is taken out. It is worked out on the quantity extracted: cost per unit of the estimated total reserve times the units extracted in the year. **Amortisation** is writing off the cost of an intangible asset (patent, copyright, trademark, software, franchise, licence) over its useful life, usually in equal yearly amounts.',
      f: [['Depletion rate per unit = Cost of the mine ÷ Estimated total quantity', 'cost of each tonne, barrel or unit in the ground'],
        ['Depletion for the year = Rate per unit × Quantity extracted in the year', 'varies with output, so it changes every year'],
        ['Amortisation per year = Cost of the intangible ÷ Useful life', 'useful life is the shorter of the legal life and the expected useful life'],
        ['Depreciation: tangible fixed assets · Depletion: natural resources · Amortisation: intangibles', 'the one-line way to tell the three apart']],
      ex: [{ q: 'Arjun Minerals bought a quarry for ₹50,00,000 with an estimated 2,00,000 tonnes of stone. It extracted 30,000 tonnes in year 1 and 40,000 tonnes in year 2. It also bought a patent for ₹6,00,000 with a legal life of 10 years, expected to be useful for 8 years.', s: ['Depletion rate = 50,00,000 ÷ 2,00,000 = **₹25 per tonne**.', 'Year 1 depletion = 30,000 × 25 = **₹7,50,000**; year 2 = 40,000 × 25 = **₹10,00,000**.', 'Patent: use the shorter life, 8 years: amortisation = 6,00,000 ÷ 8 = **₹75,000 a year**.'] }],
      rules: [['Depletion depends on output, not on time', 'If nothing is extracted in a year, there is no depletion that year.'],
        ['Amortisation is usually straight line', 'Use the shorter of the legal life and the useful life.'],
        ['Land is not depreciated', 'Land bought for mining or quarrying is a wasting asset and is depleted.']],
      hooks: [['“Dig, Deplete”', 'Anything you dig out is depleted.'], ['“Invisible? Amortise”', 'You cannot touch a patent, so you amortise it.']],
      mist: ['Using years instead of quantity extracted for depletion.', 'Amortising a patent over its legal life when it will be useful for fewer years.', 'Using the word depreciation for a patent or a mine in a definition question.'],
      board: 'MCQ and match-the-following on the three terms; a short numerical on depletion per tonne.', sim: 'deplete' },
    { id: 'slm', icon: '📏', name: 'Straight line method (SLM)',
      idea: 'Under the **straight line method** (fixed instalment or original cost method) the same amount of depreciation is charged every year. The depreciable cost is divided equally over the useful life, so a graph of book value against time is a straight line falling to the scrap value. If the asset is bought part way through the year, depreciation for that year is charged only for the months it was used.',
      f: [['Annual depreciation = (Cost − Estimated scrap value) ÷ Estimated useful life', 'when cost, scrap and life are given'],
        ['Rate of depreciation (%) = Annual depreciation ÷ Cost × 100', 'the rate is always on the original cost'],
        ['Depreciation = Cost × Rate ÷ 100', 'when the rate is given instead of the life'],
        ['Part-year depreciation = Annual depreciation × Months used ÷ 12', 'asset bought or sold during the year'],
        ['Advantages: simple; the asset can be written down to zero or scrap; suits assets like leases and patents', 'learn three advantages and two limitations'],
        ['Limitations: ignores the falling usefulness of the asset; total of depreciation plus repairs rises in later years', 'and it is not the Income Tax Act method for most assets']],
      ex: [{ q: 'Meena Traders bought a machine on 1 April 2023 for ₹1,80,000 and spent ₹20,000 on installation. Scrap value ₹20,000, useful life 6 years. Find the yearly depreciation and rate, and prepare the depreciation schedule.', s: ['Cost = 1,80,000 + 20,000 = ₹2,00,000.', 'Annual depreciation = (2,00,000 − 20,000) ÷ 6 = **₹30,000**.', 'Rate = 30,000 ÷ 2,00,000 × 100 = **15% on cost**.', 'Had it been bought on 1 October 2023, the first year’s charge would be 30,000 × 6 ÷ 12 = ₹15,000.'], h: SCHED_SLM }],
      rules: [['The SLM charge is the same every year', 'Not in a year of purchase or sale part way through the year, where it is for the months used only.'],
        ['The rate is applied to the original cost', 'Applying it to the reduced book value is WDV, a different method.'],
        ['In the last year the asset is written down to its scrap value', 'If the yearly amount was rounded, the last year’s charge takes the difference.']],
      hooks: [['“Straight line, same line”', 'Same amount every year.'], ['“Rate on cost”', 'SLM: always the original cost.']],
      mist: ['Forgetting to deduct scrap value before dividing by life.', 'Charging a full year’s depreciation on an asset bought in October.', 'Calculating the SLM rate on cost less scrap instead of on cost.'],
      board: 'Numericals (4 or 6 marks): find depreciation and rate, then prepare the asset account for 3 years, often with a second asset bought during the year.', sim: 'sched' },
    { id: 'wdv', icon: '📐', name: 'Written down value method (WDV)',
      idea: 'Under the **written down value method** (diminishing balance or reducing balance method) a fixed rate is applied each year to the book value at the start of the year, so the amount of depreciation falls every year. The book value never reaches zero. Heavy charges in early years, when the asset is new and repairs are low, and smaller charges later, when repairs rise, keep the total cost of using the asset fairly even. This is the method used under the Income Tax Act.',
      f: [['Depreciation = Opening book value × Rate ÷ 100', 'each year, on the reduced balance'],
        ['Closing book value = Opening book value − Depreciation', 'becomes the next year’s opening value'],
        ['Rate = [1 − (Scrap value ÷ Cost)^(1/n)] × 100', 'the rate that brings the cost down to scrap in n years; for reference, rarely asked to compute'],
        ['Part-year: Opening book value × Rate ÷ 100 × Months ÷ 12', 'asset bought or sold during the year'],
        ['Advantages: even charge of depreciation plus repairs; heavier charge when the asset is most useful; accepted for income tax', 'learn three advantages'],
        ['Limitations: the asset is never fully written off; choosing a fair rate is hard', 'two limitations']],
      ex: [{ q: 'Arjun Stores bought machinery on 1 April 2023 for ₹2,00,000 and charges depreciation at 20% a year on the written down value. Find depreciation for three years.', s: ['Year 1: 2,00,000 × 20% = **₹40,000**; closing value ₹1,60,000.', 'Year 2: 1,60,000 × 20% = **₹32,000**; closing value ₹1,28,000.', 'Year 3: 1,28,000 × 20% = **₹25,600**; closing value ₹1,02,400.', 'Check: total depreciation 97,600 = 2,00,000 − 1,02,400.'], h: SCHED_WDV }],
      rules: [['The rate is applied to the opening book value of each year', 'For an asset bought during the year, the first charge is for the months used, and the next year starts from the reduced value.'],
        ['Under WDV you do not deduct scrap value before applying the rate', 'Scrap value only enters when finding the rate with the formula.'],
        ['The book value never becomes zero', 'However high the rate (below 100%), something always remains.']],
      hooks: [['“Written down, rate goes round”', 'The same rate goes round and round on a smaller value.'], ['“WDV: Wanes Down Visibly”', 'The amount falls every year.']],
      mist: ['Applying the WDV rate to the original cost every year (that is SLM).', 'Deducting scrap value first and then applying the WDV rate.', 'Forgetting to time-apportion the first year when the asset was bought mid-year.'],
      board: 'Numericals (4 or 6 marks) preparing the asset account under WDV for 3 years, with purchases on different dates and sometimes a sale.', sim: 'sched' },
    { id: 'compare', icon: '⚖️', name: 'SLM vs WDV: differences and advantages',
      idea: 'Both methods spread the cost, but they differ in the base and the pattern. SLM takes the same amount from the original cost each year; WDV takes a fixed rate of a falling balance. When repairs rise with age, WDV keeps the total yearly cost of the asset (depreciation plus repairs) more even. The syllabus covers the differences and the advantages of each; changing from one method to the other is not in the Class 11 syllabus.',
      f: [['SLM: same amount, on original cost · WDV: falling amount, on book value', 'the two-line summary'],
        ['Total charge = Depreciation + Repairs', 'the reason WDV suits assets whose repairs rise with age']],
      extra: function () { return '<h3 class="oc-sub">↔️ Side by side</h3>' + cmp(['Straight line method', 'Written down value method'], CMP_SLM); },
      ex: [{ q: 'A machine costs ₹1,00,000. Under SLM depreciation is ₹20,000 a year; under WDV the rate is 30%. Repairs are ₹2,000, ₹9,000 and ₹16,000 in years 1 to 3. Compare the yearly total charge.', s: ['WDV depreciation: 30,000, then 70,000 × 30% = 21,000, then 49,000 × 30% = 14,700.', 'SLM totals rise: 22,000, 29,000, 36,000.', 'WDV totals stay fairly even: 32,000, 30,000, 30,700.'], h: CMP_REP }],
      rules: [['WDV gives a more even total charge when repairs rise', 'If repairs are small and steady, SLM is simpler and just as fair.'],
        ['SLM writes the asset down to scrap or zero', 'WDV can only come close to the scrap value.']],
      hooks: [['“Same vs Shrinking”', 'SLM same amount, WDV shrinking amount.'], ['“Repairs up, WDV down”', 'They balance each other.']],
      mist: ['Saying WDV charges the same amount each year.', 'Writing that SLM is the Income Tax method.', 'Answering a “difference” question without giving the basis for each point.'],
      board: 'A 3 or 4 mark question on differences (in a table, with the basis column) and on the advantages of each method; assertion-reason on the repair pattern.', sim: 'sched' },
    { id: 'record', icon: '📒', name: 'Recording depreciation: asset account or provision account',
      idea: 'There are two ways to record depreciation. **Charging to the asset account**: depreciation is credited to the asset account every year, so the asset account always shows the written down value. **Creating a provision for depreciation (accumulated depreciation) account**: depreciation is credited to a separate provision account; the asset account stays at its original cost, and the provision account keeps growing. In the balance sheet the provision is deducted from the cost of the asset. In both methods the Depreciation Account is closed by transfer to the Profit and Loss Account, so profit is the same.',
      f: [['Method 1: Depreciation A/c Dr. To Asset A/c', 'every year end; then Profit and Loss A/c Dr. To Depreciation A/c'],
        ['Method 2: Depreciation A/c Dr. To Provision for Depreciation A/c', 'every year end; then Profit and Loss A/c Dr. To Depreciation A/c'],
        ['Balance sheet (method 1): Asset at book value (opening value less this year’s depreciation)', 'original cost is not visible'],
        ['Balance sheet (method 2): Asset at cost, less Provision for depreciation (to date)', 'shows cost, total depreciation and book value']],
      ex: [{ q: 'Arjun Stores bought machinery for ₹1,00,000 by cheque on 1 April 2023 and charges 10% a year on cost (SLM). Record depreciation by charging it to the asset account, and show the Machinery Account for two years.', s: ['Depreciation each year = 1,00,000 × 10% = ₹10,000.', 'Journal entries for year 1 are below; year 2 repeats the depreciation entries.', 'Machinery Account balance falls to ₹90,000, then ₹80,000.'], h: REC_J1 + REC_L1 },
        { q: 'The same machine, recorded by creating a Provision for Depreciation Account.', s: ['The Machinery Account stays at ₹1,00,000.', 'The provision grows to ₹10,000, then ₹20,000.', 'Balance sheet at 31 March 2025: Machinery 1,00,000 less Provision for depreciation 20,000 = **₹80,000**.'], h: REC_J2 + REC_L2 }],
      rules: [['Under the provision method the asset account stays at cost', 'When an asset is sold, its cost and its accumulated depreciation are both taken out.'],
        ['The provision account has a credit balance', 'It is shown as a deduction from the asset on the assets side, not as a liability, in modern presentation.'],
        ['Both methods give the same profit', 'They differ only in what the asset account and the balance sheet show.']],
      hooks: [['“Asset account shrinks, or provision grows”', 'One of the two always moves each year.'], ['“Cost stays, provision piles”', 'Provision method in four words.']],
      mist: ['Debiting the provision account with depreciation every year (it is credited).', 'Forgetting the transfer entry: Profit and Loss A/c Dr. To Depreciation A/c.', 'Showing the provision for depreciation on the liabilities side when the question asks for the asset to be shown net.'],
      board: '4 and 6 mark practicals: journal entries and the asset account (and provision account) for 2 to 3 years under either method.', sim: 'record' },
    { id: 'disposal', icon: '🔁', name: 'Disposal of an asset and the asset disposal account',
      idea: 'When an asset is sold, first charge depreciation up to the **date of sale**. Then compare the book value at that date with the sale price: a higher sale price gives a profit, a lower one a loss, and either goes to the Profit and Loss Account. Under the asset account method the sale, the profit or loss are all passed through the asset account. Under the provision method, the cost is transferred to an **Asset Disposal Account**, the accumulated depreciation on that asset is credited to it, the sale proceeds are credited, and the balance is profit or loss.',
      f: [['Book value on the date of sale = Cost − Depreciation up to the date of sale', 'remember the part-year depreciation in the year of sale'],
        ['Profit (loss) on sale = Sale price − Book value on the date of sale', 'credit (debit) to the Profit and Loss Account'],
        ['Asset Disposal A/c Dr. To Asset A/c (cost)', 'step 1 of the disposal account route'],
        ['Provision for Depreciation A/c Dr. To Asset Disposal A/c (accumulated depreciation)', 'step 2'],
        ['Bank A/c Dr. To Asset Disposal A/c (sale price)', 'step 3; then the balance to Profit and Loss'],
        ['Asset account route: Bank A/c Dr. To Asset A/c; loss: Profit and Loss A/c Dr. To Asset A/c; profit: Asset A/c Dr. To Profit and Loss A/c', 'when depreciation is charged to the asset account']],
      ex: [{ q: 'Meena Traders bought a machine on 1 April 2022 for ₹1,00,000 (10% a year SLM, provision method) and sold it on 30 September 2024 for ₹70,000. Record the sale through an Asset Disposal Account.', s: ['Depreciation: 2022-23 ₹10,000; 2023-24 ₹10,000; 2024-25 for 6 months ₹5,000. Accumulated = **₹25,000**.', 'Book value on 30 September 2024 = 1,00,000 − 25,000 = **₹75,000**.', 'Loss = 75,000 − 70,000 = **₹5,000**.'], h: DISP_J + DISP_L },
        { q: 'Show the sale entries if depreciation had been charged to the Machinery Account.', s: ['The Machinery Account opens 2024-25 at ₹80,000.', 'Credit it with 6 months’ depreciation ₹5,000 and sale ₹70,000; the remaining ₹5,000 is the loss.'], h: DISP_A }],
      rules: [['Always charge depreciation up to the date of sale first', 'If the asset was bought and sold in the same year, depreciation is for the months held only.'],
        ['Only the depreciation on the asset sold is transferred', 'When part of a group of machines is sold, the provision for the rest stays.'],
        ['The Asset Disposal Account is closed by the profit or loss', 'Its debit total (cost and any profit) equals its credit total (provision, sale and any loss).']],
      hooks: [['“Date, Book value, Compare”', 'Depreciate to the date, find the book value, compare with the price.'], ['“Cost in, provision out, cash out, balance P or L”', 'The disposal account in one line.']],
      mist: ['Forgetting depreciation for the part of the year before sale.', 'Transferring the whole provision balance when only one machine of several is sold.', 'Crediting a profit on sale to the asset account instead of debiting the asset account.'],
      board: '6 mark practicals: asset account (or asset and provision accounts, or an asset disposal account) for 3 years with a purchase and a sale during the period.', sim: 'dispose' },
    { id: 'provision', icon: '🛡️', name: 'Provisions, reserves and the difference',
      idea: 'A **provision** is an amount charged against profit to provide for a known liability or a fall in the value of an asset whose exact amount cannot be found: provision for depreciation, for doubtful debts, for taxation, for repairs and renewals, for discount on debtors. It must be made whether there is a profit or a loss. A **reserve** is a part of profit kept aside, after charging all expenses and provisions, to strengthen the business or meet future needs. A reserve is an appropriation of profit and is shown with capital on the liabilities side.',
      f: [['Provision: Profit and Loss A/c Dr. To Provision for ... A/c', 'a charge: it is made before net profit is found'],
        ['Reserve: Profit and Loss A/c (or Appropriation A/c) Dr. To General Reserve A/c', 'an appropriation: made out of net profit'],
        ['Provision: needed even in a loss · Reserve: only from profit', 'the fastest way to tell them apart']],
      extra: function () { return '<h3 class="oc-sub">↔️ Provision vs reserve</h3>' + cmp(['Provision', 'Reserve'], CMP_PR); },
      ex: [{ q: 'Arjun Stores earned ₹3,00,000 before providing ₹15,000 for doubtful debts. It then keeps 10% of the net profit as a general reserve. Find net profit and the reserve.', s: ['The provision is a charge: net profit = 3,00,000 − 15,000 = **₹2,85,000**.', 'The reserve is an appropriation of net profit: 10% × 2,85,000 = **₹28,500**.', 'Profit left after the reserve = 2,85,000 − 28,500 = ₹2,56,500.'] }],
      rules: [['A provision reduces net profit', 'A reserve does not reduce net profit; it is set aside from it.'],
        ['A provision is for a known liability or loss', 'If the amount were known exactly, it would be a liability (for example outstanding rent), not a provision.'],
        ['Reserves strengthen the financial position', 'They are not cash: a reserve may be used in the business unless it is invested outside as a reserve fund.']],
      hooks: [['“Provision: Prepared for the known”', 'Reserve: Ready for the unknown.'], ['“Charge vs Share”', 'Provision is a charge on profit; reserve is a share of profit.']],
      mist: ['Saying a reserve can be created in a year of loss.', 'Calling provision for doubtful debts a reserve for doubtful debts.', 'Thinking a reserve is a pile of cash.'],
      board: 'A 3 or 4 mark difference question (provision vs reserve) with the basis column; MCQ and assertion-reason on whether a provision needs a profit.', sim: 'pvr' },
    { id: 'reserves', icon: '🏦', name: 'Types of reserves, capital vs revenue reserve, reserve fund',
      idea: '**Revenue reserves** come from revenue profits of normal operations and can be used for any purpose. They are of two kinds: a **general reserve** (free reserve, kept for no stated purpose, to strengthen the business) and a **specific reserve** (kept for a stated purpose: dividend equalisation reserve, workmen compensation reserve, investment fluctuation reserve, debenture redemption reserve). **Capital reserves** come from capital profits, profits not earned in normal operations: profit on sale of fixed assets, profit on revaluation of assets and liabilities, premium on issue of shares, profit on reissue of forfeited shares. They are normally used to write off capital losses or issue bonus shares, not distributed as profit. A **secret reserve** is a reserve not shown in the balance sheet, created by understating assets or profits, for example by charging excess depreciation or treating capital expenditure as revenue. A **reserve fund** is a reserve whose amount is invested outside the business in specified securities.',
      f: [['Revenue reserve = General reserve + Specific reserves', 'from revenue profits; available for distribution'],
        ['Capital reserve: from capital profits', 'not available for distribution as profit'],
        ['Secret reserve = True value of asset − Value shown (or overstated liability)', 'hidden; profit is understated by the same amount'],
        ['Reserve fund = reserve + matching outside investment', 'shown on both sides of the balance sheet']],
      extra: function () { return '<h3 class="oc-sub">↔️ Capital reserve vs revenue reserve</h3>' + cmp(['Capital reserve', 'Revenue reserve'], CMP_CR) + '<h3 class="oc-sub">↔️ Reserve vs reserve fund</h3>' + cmp(['Reserve', 'Reserve fund'], CMP_RF); },
      ex: [{ q: 'A machine has a book value of ₹2,00,000 at the start of the year. The proper depreciation is 10% on WDV, but the business charges 25%. Find the secret reserve created.', s: ['Proper depreciation = 2,00,000 × 10% = ₹20,000; proper book value ₹1,80,000.', 'Charged = 2,00,000 × 25% = ₹50,000; book value shown ₹1,50,000.', 'Secret reserve = 1,80,000 − 1,50,000 = **₹30,000**, and profit is understated by ₹30,000.'] },
        { q: 'Classify: (a) profit of ₹40,000 on sale of land, (b) dividend equalisation reserve, (c) reserve kept for no stated purpose.', s: ['(a) Capital profit: **capital reserve**.', '(b) Kept for a stated purpose out of revenue profits: **specific (revenue) reserve**.', '(c) **General reserve**, a revenue reserve.'] }],
      rules: [['A general reserve has no stated purpose', 'A specific reserve can be used only for its stated purpose.'],
        ['Capital reserves are not distributed as profit', 'They may be used to issue fully paid bonus shares or write off capital losses.'],
        ['Secret reserves are allowed in a few businesses like banks and insurance companies for stability', 'For other businesses they hide the true position and are discouraged.']],
      hooks: [['“GS under R, C on its own, S is hidden”', 'General and Specific are revenue reserves; Capital stands alone; Secret is hidden.'], ['“Fund = invested”', 'A reserve becomes a reserve fund when its money is invested outside.']],
      mist: ['Calling profit on sale of a fixed asset a revenue reserve.', 'Listing a provision (for taxation, depreciation) as a type of reserve.', 'Saying a secret reserve appears on the liabilities side.'],
      board: 'MCQ and short answers on the types of reserves with an example of each; a 3 or 4 mark difference between capital and revenue reserve; reserve vs reserve fund.',
      ahead: 'In Class 12, reserves reappear when partners share accumulated profits and when companies show “Reserves and Surplus” under shareholders’ funds.', sim: 'pvr' }
  ];

  /* ------------------------------------------------------------------ lab helpers */
  var S = { sc: 200000, ss: 10, sl: 6, sr: 20, rc: 100000, rr: 10, rm: 'asset', rb: 'slm', ry: 2,
    dc: 100000, dr: 10, db: 'slm', dy: 2, dm: 6, dp: 70, da: 'disp', cs: 40000, cl: 8,
    mc: 5000000, mq: 200000, e1: 30000, e2: 40000, e3: 50000, pc: 600000, pl: 10, pu: 8 };
  var SF = {};
  var state = { tab: 'start', topic: T[0].id, sim: 'sched' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function showv(k) { var f = SF[k], v = S[k]; return f === 'inr' ? inr(v) : f === 'pct' ? v + '%' : f === 'yr' ? v + (v === 1 ? ' year' : ' years') : f === 'mo' ? v + (v === 1 ? ' month' : ' months') : f === 't' ? grp(v) + ' t' : String(v); }
  function slider(k, label, min, max, step, fmt) { SF[k] = fmt; return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + showv(k) + '</b></label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth || 300, h = c.clientHeight || 200; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h }; }
  function lab(g, s, x, y, col, al, fnt) { g.font = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 4, 0, 7); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function lakh(n) { return n >= 10000000 ? (n / 10000000).toFixed(2).replace(/\.?0+$/, '') + ' cr' : n >= 100000 ? (n / 100000).toFixed(1).replace(/\.0$/, '') + ' L' : grp(n); }
  var MADE_UP = '<p class="oc-small">Names and figures are made up for practice. Amounts are rounded to the nearest rupee. Accounting year: 1 April to 31 March.</p>';

  var SIM = {};

  /* 1 · SLM vs WDV schedule */
  SIM.sched = {
    html: function () {
      return slider('sc', 'Cost of the machine', 50000, 1000000, 10000, 'inr') + slider('ss', 'Estimated scrap value, as % of cost', 0, 40, 1, 'pct') + slider('sl', 'Useful life', 2, 15, 1, 'yr') + slider('sr', 'WDV rate a year', 5, 60, 1, 'pct') +
        canvas('cv-s', 240) + '<div class="oc-out" id="o-s"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-s'); if (!o) return;
      var C = S.sc, Sv = Math.round(C * S.ss / 100), n = S.sl, r = S.sr, per = (C - Sv) / n, rows = [], b1 = C, b2 = C, s1 = 0, s2 = 0, v1 = [C], v2 = [C], y;
      for (y = 1; y <= n; y++) {
        var d1 = y < n ? Math.round(per) : b1 - Sv, d2 = Math.round(b2 * r / 100);
        rows.push([String(y), '31 Mar ' + (2023 + y), b1, d1, b1 - d1, b2, d2, b2 - d2]);
        b1 -= d1; b2 -= d2; s1 += d1; s2 += d2; v1.push(b1); v2.push(b2);
      }
      rows.push({ tot: 1, c: ['Total', '', '', s1, '', '', s2, ''] });
      var need = Sv > 0 ? (1 - Math.pow(Sv / C, 1 / n)) * 100 : 0, slmRate = per / C * 100;
      var C2 = ctx2d('cv-s');
      if (C2) {
        var g = C2.g, W = C2.w, H = C2.h, L = 56, R = W - 14, Tp = 16, B = H - 30, X = function (i) { return L + (R - L) * i / n; }, Y = function (v) { return B - (B - Tp) * v / C; }, i;
        line(g, L, Tp, L, B, '#9aa3b5'); line(g, L, B, R, B, '#9aa3b5');
        [0, 0.5, 1].forEach(function (f) { lab(g, lakh(C * f), L - 6, Y(C * f) + 4, '#5b6785', 'right'); line(g, L, Y(C * f), R, Y(C * f), '#eee8da'); });
        for (i = 0; i <= n; i++) if (n <= 10 || i % 2 === 0) lab(g, String(i), X(i), B + 14, '#5b6785', 'center');
        lab(g, 'years', R, B + 26, '#5b6785', 'right');
        if (Sv > 0) { line(g, L, Y(Sv), R, Y(Sv), '#b03a2e', 1, [4, 4]); lab(g, 'scrap', R - 2, Y(Sv) - 4, '#b03a2e', 'right'); }
        [[v1, '#e07a1f'], [v2, '#14213d']].forEach(function (s) { g.strokeStyle = s[1]; g.lineWidth = 2.2; g.beginPath(); s[0].forEach(function (v, k) { if (k) g.lineTo(X(k), Y(v)); else g.moveTo(X(k), Y(v)); }); g.stroke(); s[0].forEach(function (v, k) { dot(g, X(k), Y(v), s[1], 3); }); });
        lab(g, '● SLM', L + 8, Tp + 10, '#e07a1f', 'left', 'bold 11px sans-serif'); lab(g, '● WDV ' + r + '%', L + 60, Tp + 10, '#14213d', 'left', 'bold 11px sans-serif');
      }
      var first = rows[0], end2 = v2[n];
      o.innerHTML = '<p style="margin:0"><b>SLM:</b> (' + inr(C) + ' − ' + inr(Sv) + ') ÷ ' + n + ' = <b>' + inr(Math.round(per)) + '</b> a year, a rate of ' + slmRate.toFixed(2).replace(/\.?0+$/, '') + '% on cost. <b>WDV:</b> ' + r + '% of each year’s opening value, starting at <b>' + inr(first[6]) + '</b>.</p>' +
        tbl(['Year', 'Year ending', 'SLM opening', 'SLM dep.', 'SLM closing', 'WDV opening', 'WDV dep.', 'WDV closing'], rows, 700) +
        (Sv > 0 ? '<div class="' + (Math.abs(end2 - Sv) <= C * 0.02 ? 'oc-good' : 'oc-alert') + '">After ' + n + ' years WDV leaves ' + inr(end2) + ' against a scrap value of ' + inr(Sv) + '. The WDV rate that reaches the scrap value in ' + n + ' years is about <b>' + need.toFixed(2) + '%</b> (rate = [1 − (scrap ÷ cost)^(1/n)] × 100).</div>'
          : '<div class="oc-alert">With no scrap value, WDV never writes the machine down to zero: after ' + n + ' years ' + inr(end2) + ' still remains. SLM reaches zero exactly.</div>') +
        '<p class="oc-small" style="margin-top:8px">Year 1 charge is ' + (first[6] > first[3] ? 'higher under WDV' : first[6] < first[3] ? 'higher under SLM' : 'the same') + '. Under SLM the last year takes any rounding difference so that the book value lands exactly on the scrap value. Machine bought on 1 April 2023.</p>';
    }
  };

  /* 2 · recording: asset account vs provision account */
  SIM.record = {
    html: function () {
      return '<div class="oc-ctl"><label>Method of recording</label>' + pills('rm', [['asset', 'Charge to the asset account'], ['prov', 'Provision for depreciation account']], S.rm, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Method of depreciation</label>' + pills('rb', [['slm', 'Straight line (on cost)'], ['wdv', 'Written down value']], S.rb) + '</div>' +
        '<div class="oc-ctl"><label>Show the books up to</label>' + pills('ry', [[1, 'Year 1: 2023-24'], [2, 'Year 2: 2024-25'], [3, 'Year 3: 2025-26']], S.ry) + '</div>' +
        slider('rc', 'Cost of machinery bought by cheque on 1 April 2023', 50000, 500000, 10000, 'inr') + slider('rr', 'Rate of depreciation a year', 5, 30, 1, 'pct') + '<div class="oc-out" id="o-r"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-r'); if (!o) return;
      var C = S.rc, r = S.rr, Y = S.ry, d = [0], bv = [C], acc = [0], y;
      for (y = 1; y <= 3; y++) { var x = S.rb === 'slm' ? Math.round(C * r / 100) : Math.round(bv[y - 1] * r / 100); x = Math.min(x, bv[y - 1]); d.push(x); bv.push(bv[y - 1] - x); acc.push(acc[y - 1] + x); }
      var prov = S.rm === 'prov', cr = prov ? 'Provision for Depreciation A/c' : 'Machinery A/c', ye = function (k) { return (2023 + k) + ' Mar 31'; }, ys = function (k) { return (2022 + k) + ' Apr 1'; };
      var es = []; if (Y === 1) es.push({ d: '2023 Apr 1', dr: [['Machinery A/c', C]], cr: [['Bank A/c', C]], n: 'Being machinery bought by cheque' });
      es.push({ d: ye(Y), dr: [['Depreciation A/c', d[Y]]], cr: [[cr, d[Y]]], n: 'Being depreciation for ' + (2022 + Y) + '-' + String(23 + Y) + ' charged' });
      es.push({ d: ye(Y), dr: [['Profit and Loss A/c', d[Y]]], cr: [['Depreciation A/c', d[Y]]], n: 'Being depreciation transferred to the Profit and Loss Account' });
      var mb = [], pb = [];
      for (y = 1; y <= Y; y++) {
        if (!prov) mb.push({ dr: [[ys(y), y === 1 ? 'To Bank A/c' : 'To Balance b/d', bv[y - 1]]], cr: [[ye(y), 'By Depreciation A/c', d[y]], [ye(y), 'By Balance c/d', bv[y]]] });
        else { mb.push({ dr: [[ys(y), y === 1 ? 'To Bank A/c' : 'To Balance b/d', C]], cr: [[ye(y), 'By Balance c/d', C]] }); pb.push({ dr: [[ye(y), 'To Balance c/d', acc[y]]], cr: [[ys(y), 'By Balance b/d', acc[y - 1]], [ye(y), 'By Depreciation A/c', d[y]]] }); }
      }
      var led = LA('Machinery Account', mb) + (prov ? LA('Provision for Depreciation Account', pb) : '') + LA('Depreciation Account (' + (2022 + Y) + '-' + String(23 + Y) + ')', [{ dr: [[ye(Y), 'To ' + cr, d[Y]]], cr: [[ye(Y), 'By Profit and Loss A/c', d[Y]]] }]);
      var bs = prov ? tbl(['Assets (balance sheet at 31 March ' + (2023 + Y) + ')', '₹', '₹'], [['Machinery (at cost)', C, ''], ['Less: Provision for depreciation', acc[Y], ''], ['<b>Book value</b>', '', bv[Y]]])
        : tbl(['Assets (balance sheet at 31 March ' + (2023 + Y) + ')', '₹', '₹'], [['Machinery (opening book value)', bv[Y - 1], ''], ['Less: Depreciation for the year', d[Y], ''], ['<b>Book value</b>', '', bv[Y]]]);
      o.innerHTML = '<p style="margin:0">Depreciation: ' + [1, 2, 3].map(function (k) { return 'year ' + k + ' <b>' + inr(d[k]) + '</b>'; }).join(', ') + (S.rb === 'slm' ? ' (same each year, on cost).' : ' (falling, on the opening book value).') + '</p>' +
        '<h3 class="oc-sub" style="font-size:16px">Journal, year ' + Y + '</h3>' + J(es) + '<h3 class="oc-sub" style="font-size:16px">Ledger</h3>' + led + '<h3 class="oc-sub" style="font-size:16px">Balance sheet extract</h3>' + bs +
        '<div class="oc-good">' + (prov ? 'The Machinery Account stays at the cost of ' + inr(C) + '; the provision has grown to ' + inr(acc[Y]) + '.' : 'The Machinery Account itself shows the written down value, ' + inr(bv[Y]) + '; the original cost is no longer visible.') + ' Either way the Profit and Loss Account is charged ' + inr(d[Y]) + ' this year and the book value is ' + inr(bv[Y]) + '.</div>';
    }
  };

  /* 3 · disposal of an asset */
  var MON = ['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March'], MS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  SIM.dispose = {
    html: function () {
      return '<div class="oc-ctl"><label>Method of depreciation</label>' + pills('db', [['slm', 'Straight line (on cost)'], ['wdv', 'Written down value']], S.db, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Record the sale through</label>' + pills('da', [['disp', 'Asset disposal account (provision method)'], ['asset', 'The machinery account (asset account method)']], S.da) + '</div>' +
        slider('dc', 'Cost of machine bought on 1 April 2022', 50000, 500000, 10000, 'inr') + slider('dr', 'Rate of depreciation a year', 5, 30, 1, 'pct') +
        slider('dy', 'Full years held before the year of sale', 0, 4, 1, 'yr') + slider('dm', 'Months used in the year of sale (from 1 April)', 0, 12, 1, 'mo') + slider('dp', 'Sale price, as % of cost', 0, 120, 1, 'pct') +
        '<div class="oc-out" id="o-d"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-d'); if (!o) return;
      var C = S.dc, r = S.dr, fy = S.dy, m = S.dm, book = C, rows = [], i, acc0 = 0;
      for (i = 0; i < fy; i++) { var x = Math.min(book, S.db === 'slm' ? Math.round(C * r / 100) : Math.round(book * r / 100)); rows.push([(2022 + i) + '-' + (23 + i), '12', book, x, book - x]); book -= x; acc0 += x; }
      var dcur = Math.min(book, Math.round((S.db === 'slm' ? C : book) * r / 100 * m / 12)), sy = 2022 + fy, yr = m <= 9 ? sy : sy + 1;
      var day = m === 0 ? 1 : [30, 31, 30, 31, 31, 30, 31, 30, 31, 31, (yr % 4 === 0 ? 29 : 28), 31][m - 1], mon = m === 0 ? 'Apr' : MS[m - 1], date = yr + ' ' + mon + ' ' + day, dateTxt = day + ' ' + (m === 0 ? 'April' : MON[m - 1]) + ' ' + yr;
      rows.push([sy + '-' + (sy - 1999) + ' (to the sale)', String(m), book, dcur, book - dcur]);
      var acc = acc0 + dcur, bv = C - acc, sale = Math.round(C * S.dp / 100), pl = sale - bv;
      var sch = tbl(['Year', 'Months', 'Opening value (₹)', 'Depreciation (₹)', 'Closing value (₹)'], rows.concat([{ tot: 1, c: ['Total depreciation', '', '', acc, ''] }]), 520);
      var out;
      if (S.da === 'disp') {
        out = J([{ d: date, dr: [['Depreciation A/c', dcur]], cr: [['Provision for Depreciation A/c', dcur]], n: 'Being depreciation to the date of sale' },
          { d: date, dr: [['Asset Disposal A/c', C]], cr: [['Machinery A/c', C]], n: 'Being cost of the machine sold transferred' },
          { d: date, dr: [['Provision for Depreciation A/c', acc]], cr: [['Asset Disposal A/c', acc]], n: 'Being accumulated depreciation transferred' },
          { d: date, dr: [['Bank A/c', sale]], cr: [['Asset Disposal A/c', sale]], n: 'Being the machine sold' },
          pl > 0 ? { d: date, dr: [['Asset Disposal A/c', pl]], cr: [['Profit and Loss A/c', pl]], n: 'Being profit on sale transferred' } : { d: date, dr: [['Profit and Loss A/c', -pl]], cr: [['Asset Disposal A/c', -pl]], n: 'Being loss on sale transferred' }]) +
          LA('Asset Disposal Account', [{ dr: [[date, 'To Machinery A/c', C], [date, 'To Profit and Loss A/c (profit)', pl > 0 ? pl : 0]], cr: [[date, 'By Provision for Depreciation A/c', acc], [date, 'By Bank A/c', sale], [date, 'By Profit and Loss A/c (loss)', pl < 0 ? -pl : 0]] }]);
      } else {
        out = J([{ d: date, dr: [['Depreciation A/c', dcur]], cr: [['Machinery A/c', dcur]], n: 'Being depreciation to the date of sale' },
          { d: date, dr: [['Bank A/c', sale]], cr: [['Machinery A/c', sale]], n: 'Being the machine sold' },
          pl > 0 ? { d: date, dr: [['Machinery A/c', pl]], cr: [['Profit and Loss A/c', pl]], n: 'Being profit on sale transferred' } : { d: date, dr: [['Profit and Loss A/c', -pl]], cr: [['Machinery A/c', -pl]], n: 'Being loss on sale written off' }]) +
          LA('Machinery Account (' + sy + '-' + (sy - 1999) + ')', [{ dr: [[sy + ' Apr 1', 'To Balance b/d', C - acc0], [date, 'To Profit and Loss A/c (profit)', pl > 0 ? pl : 0]], cr: [[date, 'By Depreciation A/c', dcur], [date, 'By Bank A/c', sale], [date, 'By Profit and Loss A/c (loss)', pl < 0 ? -pl : 0]] }]);
      }
      o.innerHTML = '<p style="margin:0">Sold on <b>' + dateTxt + '</b>. Depreciation to the date of sale ' + inr(acc) + ', book value <b>' + inr(bv) + '</b>, sale price <b>' + inr(sale) + '</b>.</p>' + sch +
        '<div class="' + (pl >= 0 ? 'oc-good' : 'oc-alert') + '">' + (pl > 0 ? 'Profit on sale = ' + inr(sale) + ' − ' + inr(bv) + ' = ' + inr(pl) + ', credited to the Profit and Loss Account.' : pl < 0 ? 'Loss on sale = ' + inr(bv) + ' − ' + inr(sale) + ' = ' + inr(-pl) + ', debited to the Profit and Loss Account.' : 'Sale price equals book value: no profit or loss.') + (sale === 0 ? ' The machine was scrapped with no sale value, so there is no bank entry.' : '') + (m === 0 ? ' Sold on the first day of the year, so no depreciation is charged in the year of sale.' : '') + '</div>' + out;
    }
  };

  /* 4 · what goes into the cost of an asset */
  var CI = [['Purchase price of the machine', 350000, 'i', 'the basic cost'], ['Freight and cartage to bring it to the factory', 12000, 'i', 'needed to bring the asset to its place of use'], ['Installation charges paid to the supplier', 18000, 'i', 'needed to make it ready for use'],
    ['Wages paid to own workers for installing it', 7000, 'i', 'installation, even though paid to own staff'], ['Cost of a trial run before production started', 5000, 'i', 'testing before use is part of getting it ready'], ['Brokerage paid to the agent who arranged the purchase', 8000, 'i', 'a cost of acquiring the asset'],
    ['Annual maintenance contract for the first year of use', 9000, 'x', 'keeps the asset running after it is ready: revenue expense'], ['Insurance premium for the first year of running', 6000, 'x', 'a yearly running cost: revenue expense'], ['Fuel and oil used for production after installation', 4000, 'x', 'a running cost of production: revenue expense']];
  SIM.cost = {
    html: function () {
      return '<p class="oc-small" style="margin-top:0">Meena Traders bought a machine. For each payment, decide: add it to the cost of the machine, or treat it as a revenue expense?</p>' +
        CI.map(function (c, i) { return '<div class="oc-ctl" style="margin:6px 0 10px"><label>' + (i + 1) + '. ' + c[0] + ': ' + inr(c[1]) + '</label>' + pills('c' + i, [['i', 'Add to cost'], ['x', 'Revenue expense']], S['c' + i]) + '</div>'; }).join('') +
        slider('cs', 'Estimated scrap value', 0, 80000, 5000, 'inr') + slider('cl', 'Useful life', 2, 15, 1, 'yr') + '<div class="oc-out" id="o-c"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-c'); if (!o) return;
      var mine = 0, right = 0, ans = 0, ok = 0, rows = CI.map(function (c, i) {
        var v = S['c' + i]; if (c[2] === 'i') right += c[1]; if (v === 'i') mine += c[1]; if (v) { ans++; if (v === c[2]) ok++; }
        return [c[0], c[1], v ? (v === 'i' ? 'cost' : 'expense') : '<span class="oc-small">not chosen</span>', v ? (v === c[2] ? '✅ ' : '❌ ') + (c[2] === 'i' ? 'cost' : 'expense') + ': ' + c[3] : '<span class="oc-small">choose first</span>'];
      });
      var dm = Math.max(0, mine - S.cs) / S.cl, dr = Math.max(0, right - S.cs) / S.cl;
      o.innerHTML = '<p style="margin:0">Answered ' + ans + ' of ' + CI.length + ', correct ' + ok + '.</p>' + tbl(['Payment', '₹', 'Your choice', 'Check'], rows, 560) +
        '<div class="oc-two" style="margin-top:10px"><div class="oc-card"><span class="oc-chip">Your figures</span><p style="margin-top:6px">Cost <b>' + inr(mine) + '</b>' + (mine < S.cs ? ': less than the scrap value, so there is nothing to depreciate.' : '; SLM depreciation = (' + inr(mine) + ' − ' + inr(S.cs) + ') ÷ ' + S.cl + ' = <b>' + inr(dm) + '</b> a year.') + '</p></div>' +
        '<div class="oc-card"><span class="oc-chip ok">Correct</span><p style="margin-top:6px">Cost <b>' + inr(right) + '</b>; SLM depreciation = (' + inr(right) + ' − ' + inr(S.cs) + ') ÷ ' + S.cl + ' = <b>' + inr(dr) + '</b> a year.</p></div></div>' +
        (ans === CI.length ? '<div class="' + (ok === CI.length ? 'oc-good' : 'oc-alert') + '">' + (ok === CI.length ? 'All correct: every cost up to the point the machine is ready for use is capitalised.' : 'Some choices differ. The test: was it spent to bring the machine to its place and make it ready for use? Then it is cost.') + '</div>' : '');
    }
  };

  /* 5 · depletion and amortisation */
  SIM.deplete = {
    html: function () {
      return '<h3 class="oc-sub" style="margin-top:0;font-size:16px">⛏️ Depletion of a quarry</h3>' + slider('mc', 'Cost of the quarry', 1000000, 10000000, 500000, 'inr') + slider('mq', 'Estimated stone in the quarry', 100000, 500000, 10000, 't') +
        slider('e1', 'Extracted in year 1', 0, 100000, 5000, 't') + slider('e2', 'Extracted in year 2', 0, 100000, 5000, 't') + slider('e3', 'Extracted in year 3', 0, 100000, 5000, 't') +
        '<div class="oc-out" id="o-q"></div><h3 class="oc-sub" style="font-size:16px">📜 Amortisation of a patent</h3>' + slider('pc', 'Cost of the patent', 100000, 1000000, 50000, 'inr') + slider('pl', 'Legal life', 5, 20, 1, 'yr') + slider('pu', 'Expected useful life', 1, 20, 1, 'yr') +
        '<div class="oc-out" id="o-p"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-q'), p = $('#o-p'); if (!o || !p) return;
      var rate = S.mc / S.mq, left = S.mq, bal = S.mc, rows = [], capped = false, tot = 0;
      [S.e1, S.e2, S.e3].forEach(function (e, i) { var q = Math.min(e, left); if (q < e) capped = true; left -= q; var dd = i === 2 && left === 0 ? bal : Math.round(q * rate); dd = Math.min(dd, bal); bal -= dd; tot += dd; rows.push(['Year ' + (i + 1), grp(q) + ' t', dd, bal]); });
      rows.push({ tot: 1, c: ['Total', grp(S.mq - left) + ' t', tot, ''] });
      o.innerHTML = '<p style="margin:0">Rate = ' + inr(S.mc) + ' ÷ ' + grp(S.mq) + ' t = <b>₹' + rate.toFixed(2).replace(/\.00$/, '') + ' a tonne</b>. Depletion follows output, not time.</p>' + tbl(['Year', 'Extracted', 'Depletion (₹)', 'Quarry book value (₹)'], rows) +
        (capped ? '<div class="oc-alert">The extraction you set is more than the stone left, so it is limited to what remains. Once the quarry is empty its whole cost has been charged.</div>' : '<p class="oc-small" style="margin-top:6px">Stone left after 3 years: ' + grp(left) + ' t, valued at ' + inr(bal) + '.</p>');
      var life = Math.min(S.pl, S.pu), am = Math.round(S.pc / life), y3 = Math.max(0, S.pc - am * Math.min(3, life));
      p.innerHTML = '<p style="margin:0">Use the shorter of the legal life (' + S.pl + ') and the useful life (' + S.pu + '): <b>' + life + (life === 1 ? ' year' : ' years') + '</b>. Amortisation = ' + inr(S.pc) + ' ÷ ' + life + ' = <b>' + inr(am) + '</b> a year.</p><p class="oc-small" style="margin-top:6px">Book value after 3 years: ' + inr(y3) + (life <= 3 ? ' (fully written off by then).' : '.') + ' Entry each year: Amortisation of Patent A/c Dr. To Patent A/c, then Profit and Loss A/c Dr. To Amortisation of Patent A/c.</p>';
    }
  };

  /* 6 · provision or reserve, and which reserve */
  var PV = [['Provision for doubtful debts of ₹12,000 made at the year end', 'prov', 'a charge against profit for a known possible loss on debtors'],
    ['₹50,000 kept aside out of profits with no stated purpose', 'gen', 'a free reserve to strengthen the business'],
    ['Profit of ₹40,000 on sale of land kept aside as a reserve', 'cap', 'profit on sale of a fixed asset is a capital profit'],
    ['Dividend equalisation reserve', 'spec', 'kept to keep dividends steady: a stated purpose'],
    ['Provision for taxation', 'prov', 'a known liability whose exact amount is not yet fixed'],
    ['Machinery shown at ₹1,20,000 when its fair book value is ₹1,50,000, the difference hidden through extra depreciation', 'sec', 'the reserve is hidden by understating an asset'],
    ['Debenture redemption reserve', 'spec', 'kept for a stated purpose: repaying debentures'],
    ['Provision for depreciation on furniture', 'prov', 'a charge for the fall in value of an asset'],
    ['Premium of ₹2,00,000 received on issue of shares, kept as a reserve', 'cap', 'not earned in normal operations: a capital profit'],
    ['Workmen compensation reserve', 'spec', 'kept to pay possible claims of workers: a stated purpose']];
  var PVN = { prov: 'Provision', gen: 'General reserve', spec: 'Specific reserve', cap: 'Capital reserve', sec: 'Secret reserve' };
  SIM.pvr = {
    html: function () {
      return '<p class="oc-small" style="margin-top:0">Classify each item. General and specific reserves are revenue reserves; capital reserves come from capital profits; a secret reserve is hidden.</p>' +
        PV.map(function (q, i) { return '<div class="oc-ctl" style="margin:6px 0 10px"><label>' + (i + 1) + '. ' + q[0] + '</label>' + pills('p' + i, Object.keys(PVN).map(function (k) { return [k, PVN[k]]; }), S['p' + i]) + '</div>'; }).join('') +
        '<div class="oc-out" id="o-v"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-v'); if (!o) return;
      var ans = 0, ok = 0, rows = PV.map(function (q, i) { var v = S['p' + i]; if (v) { ans++; if (v === q[1]) ok++; } return [String(i + 1), v ? PVN[v] : '<span class="oc-small">not chosen</span>', v ? (v === q[1] ? '✅ ' : '❌ ') + '<b>' + PVN[q[1]] + '</b>: ' + q[2] : '<span class="oc-small">choose first</span>']; });
      o.innerHTML = '<p style="margin:0">Answered ' + ans + ' of ' + PV.length + ', correct <b>' + ok + '</b>.</p>' + tbl(['Item', 'Your answer', 'Check'], rows, 480) +
        (ans === PV.length ? '<div class="' + (ok === PV.length ? 'oc-good' : 'oc-alert') + '">' + (ok === PV.length ? 'All correct. Provisions are charges made before profit is found; reserves are set aside out of profit.' : 'Check the ones marked ❌: first ask “charge or appropriation?”, then “capital profit or revenue profit?”, then “stated purpose or not?”.') + '</div>' : '');
    }
  };

  var SIMS = [
    { id: 'sched', icon: '📈', title: 'SLM vs WDV schedule', desc: 'Move cost, scrap value, life and the WDV rate: both schedules side by side, a book-value chart, and the WDV rate that reaches the scrap value.' },
    { id: 'record', icon: '📒', title: 'Asset account or provision account?', desc: 'Record three years of depreciation either way: journal, Machinery Account, Provision for Depreciation Account and the balance sheet extract.' },
    { id: 'dispose', icon: '🔁', title: 'Sell the machine part way through the year', desc: 'Pick the years held, the month of sale and the price: depreciation to the date of sale, profit or loss, entries and the Asset Disposal Account.' },
    { id: 'cost', icon: '🧾', title: 'What goes into the cost?', desc: 'Nine payments for a new machine: add each to the cost or treat it as a revenue expense, then see the depreciation on your cost and on the correct cost.' },
    { id: 'deplete', icon: '⛏️', title: 'Depletion and amortisation', desc: 'A quarry depleted by the tonnes extracted, and a patent amortised over the shorter of its legal and useful life.' },
    { id: 'pvr', icon: '🛡️', title: 'Provision or reserve?', desc: 'Ten items to classify as a provision or a general, specific, capital or secret reserve, with the reason for each.' }
  ];
  var RERENDER = [];

  /* ------------------------------------------------------------------ tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks + '/' + ANA.theory : '44/80', 'marks for Unit 2 in theory'], [T.length, 'topics'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">A machine bought today will earn money for years, so its cost is spread over those years as depreciation. This chapter teaches how much to charge, how to record it, what happens when the asset is sold, and how provisions and reserves keep profit honest and the business strong. It is a numerical chapter: practise the schedules and accounts until the totals agree every time.</p>' +
      '<ol class="oc-steps"><li><b>Meaning, need, causes, factors.</b> Topics 1 to 3, then the “What goes into the cost?” lab.</li>' +
      '<li><b>Depletion and amortisation.</b> Topic 4 and its lab: three words for three kinds of asset.</li>' +
      '<li><b>SLM and WDV.</b> Topics 5 to 7. Build schedules in the SLM vs WDV lab until you can predict year 1 of each.</li>' +
      '<li><b>Recording.</b> Topic 8: asset account method and provision method. Use the recording lab for three years each way.</li>' +
      '<li><b>Disposal.</b> Topic 9: depreciation to the date of sale, then profit or loss, then the Asset Disposal Account. Work the disposal lab for several months and prices.</li>' +
      '<li><b>Provisions and reserves.</b> Topics 10 and 11, then classify ten items in the last lab.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['(Cost − Scrap) ÷ Life', 'SLM yearly depreciation'], ['Opening book value × Rate', 'WDV yearly depreciation'], ['× Months ÷ 12', 'for a part of the year'], ['Sale price − Book value', 'profit (or loss) on sale'], ['Provision = charge', 'made before net profit, even in a loss'], ['Reserve = appropriation', 'made out of net profit']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">A big unit</h3><p>This chapter sits in ' + esc(ANA ? ANA.unit_name : 'Unit 2') + ', which carries ' + (ANA ? ANA.unit_marks : 44) + ' of the ' + (ANA ? ANA.theory : 80) + ' theory marks. Expect a 6-mark account question on depreciation or disposal, plus short theory on reserves and provisions.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Practice</span><h3 style="margin-top:8px">Six labs</h3><p>Every lab checks your work and shows the working. Names and figures are made up for practice.</p></div></div>';
  }

  function topicHTML(t) {
    var sim = SIMS.filter(function (s) { return s.id === t.sim; })[0], i = T.indexOf(t);
    return '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (i + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the lab: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Rules, formats and formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Rule, entry or formula</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td style="font-weight:600;color:var(--navy)">' + rich(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      (t.extra ? t.extra() : '') +
      '<h3 class="oc-sub">✏️ Worked examples</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + rich(e.q) + '</b></p><ol class="oc-steps" style="margin-top:8px">' + e.s.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol>' + (e.h || '') + '</div>'; }).join('') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div>' + (t.ahead ? '<div class="oc-card"><span class="oc-chip vio">Looking ahead</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.ahead) + '</p></div>' : '<div class="oc-card"><span class="oc-chip vio">Presentation</span><p style="margin-top:8px;color:var(--ink)">Write dates in the journal and ledger, “Dr.” on each debit line, “To” before each credit, a narration in brackets, and close every account with matching totals.</p></div>') + '</div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← Previous topic</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">Next topic →</button>' : '') + '</div>';
  }
  function renderTopics() { var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0]; $('#p-topics').innerHTML = topicHTML(t); }

  function renderFormulas() {
    var FX = [[tex('\\text{Depreciation (SLM)} = \\dfrac{\\text{Cost} - \\text{Scrap value}}{\\text{Useful life}}', 'Depreciation (SLM) = (Cost − Scrap value) ÷ Useful life'), 'Cost, scrap and life given'],
      [tex('\\text{Rate (SLM)} = \\dfrac{\\text{Annual depreciation}}{\\text{Cost}} \\times 100', 'Rate (SLM) = Annual depreciation ÷ Cost × 100'), 'Rate always on the original cost'],
      [tex('\\text{Depreciation (WDV)} = \\text{Opening book value} \\times \\dfrac{r}{100}', 'Depreciation (WDV) = Opening book value × r ÷ 100'), 'Each year on the reduced balance'],
      [tex('r = \\left[1 - \\left(\\dfrac{S}{C}\\right)^{1/n}\\right] \\times 100', 'r = [1 − (S ÷ C)^(1/n)] × 100'), 'WDV rate that brings cost C to scrap S in n years (reference)'],
      [tex('\\text{Part year} = \\text{Annual depreciation} \\times \\dfrac{\\text{Months}}{12}', 'Part year = Annual depreciation × Months ÷ 12'), 'Asset bought or sold during the year'],
      [tex('\\text{Depletion} = \\dfrac{\\text{Cost}}{\\text{Total quantity}} \\times \\text{Quantity extracted}', 'Depletion = Cost ÷ Total quantity × Quantity extracted'), 'Mines, quarries, oil wells'],
      [tex('\\text{Amortisation} = \\dfrac{\\text{Cost of intangible}}{\\text{Useful life}}', 'Amortisation = Cost of intangible ÷ Useful life'), 'Patents, copyrights, software; shorter of legal and useful life'],
      [tex('\\text{Profit (loss) on sale} = \\text{Sale price} - \\text{Book value on date of sale}', 'Profit (loss) on sale = Sale price − Book value on date of sale'), 'Disposal of an asset']];
    var JE = [['Purchase of an asset', 'Asset A/c Dr. To Bank A/c (or Vendor’s A/c)'], ['Expenses to make it ready (freight, installation)', 'Asset A/c Dr. To Bank / Cash A/c'],
      ['Depreciation, asset account method', 'Depreciation A/c Dr. To Asset A/c'], ['Depreciation, provision method', 'Depreciation A/c Dr. To Provision for Depreciation A/c'], ['Closing the depreciation account', 'Profit and Loss A/c Dr. To Depreciation A/c'],
      ['Sale, asset account method', 'Bank A/c Dr. To Asset A/c'], ['Loss on sale, asset account method', 'Profit and Loss A/c Dr. To Asset A/c'], ['Profit on sale, asset account method', 'Asset A/c Dr. To Profit and Loss A/c'],
      ['Transfer cost to disposal account', 'Asset Disposal A/c Dr. To Asset A/c'], ['Transfer accumulated depreciation', 'Provision for Depreciation A/c Dr. To Asset Disposal A/c'], ['Sale through disposal account', 'Bank A/c Dr. To Asset Disposal A/c'],
      ['Loss (profit) on disposal', 'Profit and Loss A/c Dr. To Asset Disposal A/c (reverse for profit)'], ['Creating a provision', 'Profit and Loss A/c Dr. To Provision for ... A/c'], ['Creating a general reserve', 'Profit and Loss A/c Dr. To General Reserve A/c']];
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every formula, journal entry and ledger format in this chapter on one page, with when to use it. Print it or copy it into your notebook.</p>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Use it when</th></tr>' + FX.map(function (r) { return '<tr><td style="color:var(--navy)">' + r[0] + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">✍️ Journal entries</h3>' + tbl(['Situation', 'Entry'], JE.map(function (r) { return ['<b>' + esc(r[0]) + '</b>', esc(r[1])]; }), 480) +
      '<h3 class="oc-sub">📒 Ledger formats</h3><p class="oc-small">Asset account method: the Machinery Account falls each year.</p>' + REC_L1 + '<p class="oc-small" style="margin-top:12px">Provision method: the Machinery Account stays at cost; the provision grows.</p>' + REC_L2 +
      '<p class="oc-small" style="margin-top:12px">Asset Disposal Account (machine of ₹1,00,000 sold for ₹70,000 after ₹25,000 depreciation).</p>' + DISP_L +
      '<h3 class="oc-sub">↔️ Differences to learn as tables</h3><p class="oc-small">SLM vs WDV</p>' + cmp(['Straight line method', 'Written down value method'], CMP_SLM) +
      '<p class="oc-small" style="margin-top:12px">Provision vs reserve</p>' + cmp(['Provision', 'Reserve'], CMP_PR) + '<p class="oc-small" style="margin-top:12px">Capital reserve vs revenue reserve</p>' + cmp(['Capital reserve', 'Revenue reserve'], CMP_CR) +
      '<p class="oc-small" style="margin-top:12px">Reserve vs reserve fund</p>' + cmp(['Reserve', 'Reserve fund'], CMP_RF) +
      '<p class="oc-small" style="margin-top:12px">Depreciation, depletion and amortisation</p>' + tbl(['Term', 'Used for', 'Based on'], [['<b>Depreciation</b>', 'Fixed tangible assets: building, machinery, furniture, vehicles', 'Use, time, obsolescence'], ['<b>Depletion</b>', 'Natural resources: mines, quarries, oil wells', 'Quantity extracted'], ['<b>Amortisation</b>', 'Intangibles: patents, copyrights, trademarks, software', 'Useful life, usually equal instalments']]) +
      '<h3 class="oc-sub">🗂️ Every rule by topic</h3><div class="oc-scroll"><table class="oc-tbl" style="min-width:520px"><tr><th>Topic</th><th>Rule, entry or formula</th><th>When to use it</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td style="font-weight:600;color:var(--navy)">' + rich(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting yourself: move a slider or choose an option, predict the answer, then check the working. Names and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, CH = L.chapters || {}, U = ANA.units || [], mx = Math.max.apply(null, U.map(function (u) { return u.marks; }).concat([1]));
    var html = '<h2 class="oc-sec">Exam weight: how much this unit counts</h2><p class="oc-lead">The Class 11 Accountancy exam has a theory paper of <b>' + ANA.theory + ' marks (3 hours)</b> and a project of <b>' + ANA.project + ' marks</b>. This chapter is part of ' + esc(ANA.unit_name) + ' (' + esc(ANA.part) + '), which carries <b>' + ANA.unit_marks + ' of the ' + ANA.theory + '</b> theory marks.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">Theory paper</span><div class="oc-big" style="margin-top:8px">' + ANA.theory + '</div><p>marks, 3 hours</p></div><div class="oc-card"><span class="oc-chip">Project</span><div class="oc-big" style="margin-top:8px">' + ANA.project + '</div><p>marks, done during the year</p></div><div class="oc-card"><span class="oc-chip or">This unit</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + '/' + ANA.theory + '</div><p>' + esc(ANA.unit_name) + '</p></div></div>' +
      '<h3 class="oc-sub">📊 Marks by unit (CBSE 2025-26)</h3><div class="oc-card">' + U.map(function (u) { var me = u.n === ANA.unit_n; return '<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><span>' + (me ? '<b>' + esc(u.name) + '</b> (this chapter)' : esc(u.name)) + '</span><b>' + u.marks + '</b></div><div style="background:#eee8da;border-radius:99px;height:12px;margin-top:4px"><div style="width:' + Math.round(u.marks / mx * 100) + '%;height:12px;border-radius:99px;background:' + (me ? 'var(--or)' : 'var(--navy)') + '"></div></div></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">📚 Chapters that share these ' + ANA.unit_marks + ' marks</h3><div class="oc-grid oc-g3">' + (ANA.unit_chapters || []).map(function (c) { var url = CH['ch' + c.n], me = 'ch' + c.n === ANA.chapter, inner = '<span class="oc-chip' + (me ? ' or' : '') + '">Chapter ' + c.n + (me ? ': you are here' : '') + '</span><h3 style="margin-top:8px">' + esc(c.title) + '</h3>'; return url && !me ? '<a class="oc-card oc-tool" href="' + url + '">' + inner + '<span class="oc-go">Open →</span></a>' : '<div class="oc-card">' + inner + (url ? '' : '<p class="oc-small">Coming soon</p>') + '</div>'; }).join('') + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter. Class 11 has no board exam: each school sets its own annual paper on the CBSE course structure, so these unit marks are a guide to how much the unit counts, not a promise of the questions. Ask your teacher for your school’s blueprint.</p>' +
      '<h3 class="oc-sub">🧠 Question typology (theory, ' + ANA.theory + ' marks)</h3>' + tbl(['Type of question', 'Marks', 'Share'], (ANA.typology || []).map(function (t) { return [esc(t.type), t.marks, t.pct + '%']; })) +
      '<h3 class="oc-sub">🗂️ Project options (' + ANA.project + ' marks)</h3><ul class="oc-list">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<p class="oc-note">For this chapter, the comprehensive project is the natural fit: charge depreciation on the fixed assets of your sole proprietorship and show the effect in the final accounts.</p>' +
      '<h3 class="oc-sub">🔗 Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where commerce leads after Class 12: courses, careers and entrance routes.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  var CARDS = [['What is depreciation?', 'The decline in the book value of a fixed tangible asset due to use, passage of time or obsolescence; the allocation of its depreciable cost over its useful life.'],
    ['Name four causes of depreciation.', 'Wear and tear, expiry of legal rights, obsolescence, abnormal factors such as accidents.'],
    ['Name the four factors that decide the amount of depreciation.', 'Cost of the asset, estimated net residual value, depreciable cost, estimated useful life.'],
    ['Depletion is used for which assets?', 'Wasting assets (natural resources) such as mines, quarries and oil wells, based on quantity extracted.'],
    ['Amortisation is used for which assets?', 'Intangible assets such as patents, copyrights, trademarks and software.'],
    ['SLM formula?', 'Annual depreciation = (Cost − Scrap value) ÷ Useful life.'],
    ['On what is WDV depreciation charged?', 'On the opening book value (written down value) of each year, at a fixed rate.'],
    ['Which method keeps depreciation plus repairs fairly even?', 'Written down value method: falling depreciation offsets rising repairs.'],
    ['Which method is used under the Income Tax Act?', 'Written down value method.'],
    ['Entry for depreciation under the provision method?', 'Depreciation A/c Dr. To Provision for Depreciation A/c; then Profit and Loss A/c Dr. To Depreciation A/c.'],
    ['How is the provision for depreciation shown in the balance sheet?', 'Deducted from the cost of the asset on the assets side.'],
    ['First step when an asset is sold during the year?', 'Charge depreciation from the start of the year up to the date of sale.'],
    ['Three credits in an Asset Disposal Account?', 'Accumulated depreciation on the asset, the sale proceeds, and a loss on sale (if any).'],
    ['Provision or reserve: which is made even in a loss?', 'A provision: it is a charge against profit. A reserve needs a profit.'],
    ['Give two examples of capital profit for a capital reserve.', 'Profit on sale of fixed assets; premium on issue of shares (also profit on revaluation, profit on reissue of forfeited shares).'],
    ['General reserve vs specific reserve?', 'General: no stated purpose, free to use. Specific: kept for a stated purpose such as dividend equalisation or debenture redemption.'],
    ['What is a secret reserve?', 'A hidden reserve created by understating assets or profits (for example excess depreciation); not shown in the balance sheet.'],
    ['Reserve vs reserve fund?', 'A reserve fund is a reserve whose amount is invested outside the business in specified securities.']];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer out loud, then tap the card to flip it.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Question</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Your school sets the annual paper on the CBSE course structure. In this chapter most marks come from accounts that balance: depreciation schedules, asset accounts, provision accounts and disposal. Theory marks come from clear differences written as tables.</p>' +
      '<h3 class="oc-sub">How to score</h3><ol class="oc-steps">' + ['Before any account, write a small working note: depreciation for each year and each asset, with the months used.', 'Read the date of purchase and the year end carefully; count months for the first and last year.', 'Decide the method of recording from the question: “provision for depreciation” or “accumulated depreciation” means the asset stays at cost.', 'On a sale, charge depreciation to the date of sale before finding profit or loss.', 'For differences, use a table with a “Basis” column and at least four points.', 'For reserves, give one example with every type you name.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' +
      ['Journal: date, “Dr.” on the debit line, “To” on the credit line, amounts in the right columns, a narration in brackets.', 'Ledger: Dr. and Cr. sides, year and date on each line, “To Balance b/d” and “By Balance c/d”, matching totals for each year.', 'Show the year in the date column whenever a new accounting year starts.', 'Label working notes (WN 1, WN 2) and refer to them in the account.', 'Write ₹ amounts with Indian grouping: 1,25,000.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip or">Common traps</span><ul class="oc-list" style="margin-top:10px">' +
      ['Full year’s depreciation on an asset bought in October.', 'WDV rate applied to the original cost in year 2.', 'Scrap value deducted under WDV.', 'Whole provision balance transferred when only one asset of several is sold.', 'Profit on sale of a fixed asset called a revenue reserve.', 'A provision listed as a type of reserve.'].map(function (t) { return '<li>⚠️ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 to 4: meaning, need, causes, factors, depletion and amortisation. Labs: cost, depletion.'], ['Day 2', 'Topic 5: SLM. Three schedules by hand, including a mid-year purchase; check in the SLM vs WDV lab.'], ['Day 3', 'Topics 6 and 7: WDV and the comparison. Three WDV schedules; write the difference table from memory.'], ['Day 4', 'Topic 8: recording both ways. Two 3-year questions in the asset account and in the provision account.'], ['Day 5', 'Topic 9: disposal. Three sale questions, one through an Asset Disposal Account; check in the disposal lab.'], ['Day 6', 'Topics 10 and 11: provisions and reserves. Write all four difference tables; classify items in the lab.'], ['Day 7', 'A timed mixed test: one 6-mark account, one disposal, two theory questions. Then the memory cards.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Not in the Class 11 syllabus: change of method of depreciation. Looking ahead: reserves come back in Class 12 partnership accounts (distributing reserves on admission or retirement) and in company balance sheets.</p>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('#tabs .oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('#oc .oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ start: renderStart, topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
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
    if (d.act) { if (SIM[state.sim].act) SIM[state.sim].act(d.act); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (RERENDER.indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k || !e.target.closest('#oc')) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = showv(k); SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
