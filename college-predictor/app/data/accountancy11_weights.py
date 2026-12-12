"""Exam weights for the Accountancy Studio (Class 11). Class 11 has no board paper and Accountancy has no JEE-style chapter data, so this is
the CBSE Class XI course structure for 2025-26: theory 80 marks (3 hours) and project 20, unit marks and the suggested question paper design.
CBSE gives marks per unit, not per chapter. Source: https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Accountancy_SrSec_2025-26.pdf"""

UNIT_MARKS = {1: 12, 2: 44, 3: 24}
PART = {1: 'Part A: Financial Accounting I', 2: 'Part A: Financial Accounting I', 3: 'Part B: Financial Accounting II'}
TYPOLOGY = [('Remembering and understanding', 32, 40), ('Applying', 24, 30), ('Analysing, evaluating and creating', 24, 30)]
PROJECT = ['Collect source documents, prepare vouchers and record transactions with them.',
           'Prepare a bank reconciliation statement from a cash book and pass book with twenty to twenty-five transactions.',
           'A comprehensive project of a sole proprietorship: journal, ledger, trial balance, trading and profit and loss account and balance sheet, '
           'with expenses, incomes, profit, assets and liabilities shown as pie or bar charts; may include simple GST transactions.']


def build(chapters, chid):
    ch = next(c for c in chapters if c['id'] == chid)
    u = ch['unit_n']
    same = [{'n': c['n'], 'title': c['title'], 'slug': c['slug']} for c in chapters if c['unit_n'] == u]
    return {'chapter': chid, 'unit_n': u, 'unit_name': ch['unit'], 'part': PART[u], 'unit_marks': UNIT_MARKS[u], 'unit_chapters': same,
            'units': [{'n': k, 'name': next(c['unit'] for c in chapters if c['unit_n'] == k), 'marks': v} for k, v in UNIT_MARKS.items()],
            'theory': 80, 'project': 20, 'typology': [{'type': t, 'marks': m, 'pct': p} for t, m, p in TYPOLOGY], 'project_options': PROJECT}
