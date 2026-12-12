"""Accountancy Studio (Class 11, members): CBSE Class 11 Accountancy (055), one chapter at a time, in the style of the science studios.
Each chapter is a self-contained script, static/js/accountancy11_<id>.js, drawn on templates/accountancy11_chapter.html. A chapter is live as
soon as its script exists. Exam weights (CBSE unit marks, question typology) are in app/data/accountancy11_weights.py."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
_C = [
    (1, 1, 'introduction-to-accounting', 'Introduction to Accounting', '📒', 'the language of business',
     'What accounting is, its objectives, advantages and limits, who uses accounting information, its qualitative characteristics, and the basic terms from capital and drawings to debtors, creditors and discounts.'),
    (2, 1, 'theory-base-of-accounting', 'Theory Base of Accounting', '🏛️', 'the rules behind the books',
     'GAAP, the basic accounting concepts from business entity to conservatism, cash and accrual basis, double entry, Accounting Standards and Ind AS, and GST.'),
    (3, 2, 'recording-of-transactions-1', 'Recording of Transactions I', '✍️', 'every debit has a credit',
     'Source documents and vouchers, the accounting equation, rules of debit and credit, the journal, and posting to and balancing the ledger.'),
    (4, 2, 'recording-of-transactions-2', 'Recording of Transactions II', '📚', 'special purpose books',
     'Simple, bank-column and petty cash books, purchases, sales and returns books, journal proper, with trade discount and simple GST.'),
    (5, 2, 'bank-reconciliation-statement', 'Bank Reconciliation Statement', '🏦', 'cash book meets pass book',
     'Why the cash book and pass book balances differ, and how to prepare a bank reconciliation statement from either balance, favourable or overdraft.'),
    (6, 2, 'trial-balance-and-rectification-of-errors', 'Trial Balance and Rectification of Errors', '⚖️', 'find it, fix it',
     'The trial balance by the balance method, errors of omission, commission, principle and compensating errors, their effect on the trial balance, rectification and the suspense account.'),
    (7, 2, 'depreciation-provisions-and-reserves', 'Depreciation, Provisions and Reserves', '📉', 'cost spread over life',
     'Depreciation, depletion and amortisation, the straight line and written down value methods, recording depreciation, disposal of assets, provisions and the types of reserves.'),
    (8, 3, 'financial-statements-1', 'Financial Statements I', '📊', 'profit and position',
     'Capital and revenue receipts and expenditure, deferred revenue expenditure, the opening entry, the trading and profit and loss account, and the balance sheet with grouping and marshalling.'),
    (9, 3, 'financial-statements-2', 'Financial Statements II', '🧾', 'adjust, then close',
     'Adjustments for closing stock, outstanding and prepaid expenses, accrued and advance income, depreciation, bad debts and provisions, abnormal loss, drawings of goods, interest on capital and manager’s commission.'),
    (10, 3, 'incomplete-records', 'Incomplete Records', '🧩', 'profit without full books',
     'Features, reasons and limitations of incomplete records, and finding profit or loss by the statement of affairs method.'),
]
UNITS = {1: 'Unit 1: Theoretical Framework', 2: 'Unit 2: Accounting Process', 3: 'Unit 3: Financial Statements of Sole Proprietorship'}
CHAPTERS = [{'n': n, 'slug': s, 'id': 'ch%d' % n, 'title': t, 'unit': UNITS[u], 'unit_n': u, 'icon': i, 'tag': g, 'desc': d} for n, u, s, t, i, g, d in _C]


def current():
    # chapters with 'live' checked now, so a chapter script added while the server runs shows up without a restart
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'accountancy11_%s.js' % c['id']))) for c in CHAPTERS]
