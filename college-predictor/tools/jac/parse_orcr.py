"""Parse one official JAC Delhi OR-CR (closing rank) PDF into {branch label: {category: closing JEE Main CRL rank}}.

usage: python -I tools/jac/parse_orcr.py UNIV file.pdf out.json      (UNIV = DTU, NSUT, IGDTUW, DSEU or IIITD)

Every university prints its own table:
  DTU, NSUT, DSEU   categories across the top, one row per branch (DTU numbers its rows; the branch name may run over two lines)
  IGDTUW            categories down the side, one column per branch
  IIITD             categories down the side, two columns per branch (JEE rank and IIIT-D rank); only the "Without Bonus" JEE rank is kept
Cells are taken from PyMuPDF's table finder; each number is matched to the header cell nearest to it horizontally (or vertically for
transposed tables), because merged cells shift column indexes. Priority-based quotas printed with a round in brackets, e.g. 235458(IV),
are kept as plain numbers only for the categories in KEEP, which never carry them.
"""
import json
import re
import sys

import pymupdf

KEEP = ['GNGND', 'GNGLD', 'EWGND', 'EWGLD', 'OBGND', 'OBGLD', 'SCGND', 'SCGLD', 'STGND', 'STGLD',
        'GNGNO', 'GNGLO', 'EWGNO', 'EWGLO', 'OBGNO', 'OBGLO', 'SCGNO', 'SCGLO', 'STGNO', 'STGLO']
CAT = re.compile(r'^(GN|EW|OB|BC|SC|ST|OP)(GN|GL|CW|PD|SG|DF|PH|NO)(D|O|OD|HS|OS)?$')


WORDS = {'GENERAL': 'GNGN', 'EWS': 'EWGN', 'OBC': 'OBGN', 'SC': 'SCGN', 'ST': 'STGN'}


def norm_cat(s, region=None):
    s = re.sub(r'[\s\-]', '', s or '').upper()
    if region and s in WORDS:
        return WORDS[s] + region             # DTU 2024: General, EWS, OBC, SC, ST under a region title
    m2 = re.fullmatch(r'(GN|EW|OB|SC|ST)(D|O)', s)
    if m2:
        return m2.group(1) + 'GN' + m2.group(2)   # DSEU 2026 Round 1: EWO, OBO, SCO, STO
    m = CAT.match(s)
    if not m:
        return None
    a, b, c = m.groups()
    a = {'BC': 'OB', 'OP': 'GN'}.get(a, a)
    b = {'NO': 'GN'}.get(b, b)
    c = {'OD': 'O', 'HS': 'D', 'OS': 'O', None: 'D'}.get(c, c)
    return a + b + c


def num(s):
    s = re.sub(r'\s+', '', s or '')
    if re.search(r'\(', s):
        return None                       # priority-based value, e.g. 235458(IV): not used
    return int(s) if re.fullmatch(r'\d{2,7}', s) else None


def cx(b):
    return (b[0] + b[2]) / 2


def cy(b):
    return (b[1] + b[3]) / 2


def cells(table):
    """[(row_index, bbox, text)] for every non-empty cell."""
    out = []
    texts = table.extract()
    for i, row in enumerate(table.rows):
        for j, b in enumerate(row.cells):
            t = texts[i][j] if j < len(texts[i]) else None
            if b and t and t.strip():
                out.append((i, b, t.strip()))
    return out


def across(page, table, label_fn):
    """Categories across the top: header row = the row with most category codes."""
    cs = cells(table)
    by_row = {}
    for i, b, t in cs:
        by_row.setdefault(i, []).append((b, t))
    alltxt = ' '.join(t for _, _, t in cs).lower().replace(' ', '')
    region = 'O' if 'outsidedelhi' in alltxt else 'D'
    hdr_i = max(by_row, key=lambda i: sum(1 for b, t in by_row[i] if norm_cat(t, region)), default=None)
    heads = [(cx(b), norm_cat(t, region)) for b, t in by_row.get(hdr_i, []) if norm_cat(t, region)]
    if len(heads) < 3:
        return {}
    first_x = min(x for x, _ in heads) - 12
    out = {}
    for i, items in by_row.items():
        if i <= hdr_i:
            continue
        label = label_fn(page, items, first_x)
        if not label:
            continue
        rec = out.setdefault(label, {})
        for b, t in items:
            if cx(b) < first_x:
                continue
            v = num(t)
            if v is None:
                continue
            cat = min(heads, key=lambda h: abs(h[0] - cx(b)))[1]
            if cat in KEEP and cat not in rec:
                rec[cat] = v
    return out


def down(table, jee_only=False):
    """Categories down the side (IGDTUW, IIITD): header row = the row above the first category row with most text cells."""
    cs = cells(table)
    rows = {}
    for i, b, t in cs:
        rows.setdefault(i, []).append((b, t))
    cat_rows = {i: next((norm_cat(t) for b, t in sorted(items, key=lambda x: x[0][0])[:2] if norm_cat(t)), None) for i, items in rows.items()}
    cat_rows = {i: c for i, c in cat_rows.items() if c}
    if not cat_rows:
        return {}
    first = min(cat_rows)
    above = [i for i in rows if i < first]
    # branch header: the row above the data with most non-numeric cells that are not "JEE Rank"/"IIITD Rank"
    def is_branch(t):
        return not num(t) and not re.search(r'rank|jee|iiit|labels|category|code|region|bonus|cut', t, re.I) and len(t) <= 22
    hdr_i = max(above, key=lambda i: sum(1 for b, t in rows[i] if is_branch(t)), default=None)
    if hdr_i is None:
        return {}
    heads = [(cx(b), re.sub(r'[\s\-.]', '', t)) for b, t in rows[hdr_i] if is_branch(t)]
    jee_x = None
    if jee_only:
        sub = [cx(b) for i in above if i > hdr_i for b, t in rows[i] if re.search(r'jee', t, re.I)]
        jee_x = sorted(sub)
    out = {}
    for i, c in cat_rows.items():
        if c not in KEEP:
            continue
        for b, t in rows[i]:
            v = num(t)
            if v is None:
                continue
            x = cx(b)
            if jee_only:
                if not jee_x:
                    continue
                k = min(jee_x, key=lambda j: abs(j - x))
                if abs(k - x) > 25:
                    continue                 # an IIIT-D rank column, not a JEE rank
                x = k
                br = min([h for h in heads if h[0] >= x - 8] or heads, key=lambda h: abs(h[0] - x))[1]
            else:
                br = min(heads, key=lambda h: abs(h[0] - x))[1]
            out.setdefault(br, {}).setdefault(c, v)
    return out


def dtu_label(page, items, first_x):
    """DTU rows are numbered: the label is the S.No.; the branch name is read separately from the words left of the table."""
    for b, t in sorted(items, key=lambda x: x[0][0]):
        if cx(b) < first_x and re.fullmatch(r'\d{1,2}', t.strip()):
            return 'S' + t.strip()
    for b, t in sorted(items, key=lambda x: x[0][0]):
        if cx(b) < first_x and re.search(r'[a-z]{4}', t):
            return 'N:' + re.sub(r'\s+', ' ', t).strip()      # DTU 2024: no S.No., the branch name is the label
    return None


def code_label(page, items, first_x):
    for b, t in sorted(items, key=lambda x: x[0][0]):
        if cx(b) < first_x:
            s = re.sub(r'[\s\-*]', '', t)
            if re.fullmatch(r'[A-Za-z]{2,6}\d{0,2}', s):
                return s.upper()
    return None


def dtu_names(doc):
    """S.No. -> branch name from the words left of the first category column on the first page."""
    p = doc[0]
    W = p.get_text('words')
    heads = [w for w in W if norm_cat(w[4])]
    if not heads:
        return {}
    first_x = min(w[0] for w in heads) - 5
    top = min(w[1] for w in heads)
    snos = [(w[1], w[4]) for w in W if re.fullmatch(r'\d{1,2}', w[4]) and w[0] < 95 and w[1] > top]
    names = {}
    seen = set()
    for w in W:
        if 90 <= w[0] < first_x and w[1] > top + 5 and not re.fullmatch(r'\d+', w[4]):
            if not snos:
                break
            y, s = min(snos, key=lambda z: abs(z[0] - w[1]))
            if abs(y - w[1]) > 16:
                continue
            key = (s, round(w[0]), round(w[1]))
            if key in seen:
                continue
            seen.add(key)
            names.setdefault(s, []).append((w[1], w[0], w[4]))
    out = {}
    for s, ws in names.items():
        lines = {}
        for y, x, t in ws:
            lines.setdefault(round(y), []).append((x, t))
        txt = ' '.join(' '.join(t for x, t in sorted(v)) for k, v in sorted(lines.items()))
        out['S' + s] = re.sub(r'\s+', ' ', txt).strip()
    # repair names whose first line also caught the next row's words: keep text up to a balanced bracket
    return out


def parse(univ, path):
    doc = pymupdf.open(path)
    res = {}
    pages = list(doc)
    if univ == 'IIITD':                   # keep the "Without Bonus" table when both are printed
        wo = [p for p in pages if re.search(r'without\s*bonus', p.get_text(), re.I)]
        pages = wo or pages
    for page in pages:
        for t in page.find_tables().tables:
            if univ in ('DTU',):
                part = across(page, t, dtu_label)
            elif univ in ('NSUT', 'DSEU'):
                part = across(page, t, code_label)
            elif univ == 'IGDTUW':
                part = down(t)
            else:
                part = down(t, jee_only=True)
            for k, v in part.items():
                for c, r in v.items():
                    res.setdefault(k, {}).setdefault(c, r)
    names = dtu_names(doc) if univ == 'DTU' else {}
    return {'rows': res, 'names': names}


if __name__ == '__main__':
    univ, path, out = sys.argv[1:4]
    r = parse(univ, path)
    json.dump(r, open(out, 'w', encoding='utf-8'), indent=0, ensure_ascii=False)
    print(univ, path.split('/')[-1].split('\\')[-1], 'branches', len(r['rows']), 'values', sum(len(v) for v in r['rows'].values()))


# ---------- word-position reader for the across layout (DTU, NSUT, DSEU) ----------
DTU_CODES = [('MAM', r'automotive'), ('MAE', r'automation'), ('CSDA', r'data science'), ('ITCS', r'cyber'), ('VLSI', r'vlsi'), ('CSE', r'computer science'),
             ('IT', r'information technology'), ('SE', r'software'), ('MCE', r'mathematics'), ('ECE', r'electronics and communication|electronics & communication'),
             ('EE', r'electrical'), ('ME', r'mechanical'), ('EP', r'physics'), ('CHE', r'chemical'), ('CE', r'civil'), ('PIE', r'production'),
             ('ENE', r'environment'), ('BT', r'bio')]


def dtu_code(text):
    t = text.lower()
    for c, rx in DTU_CODES:
        if re.search(rx, t):
            return c
    return None


def words_across(page, univ):
    W = page.get_text('words')
    m = page.rotation_matrix              # NSUT 2026 Round 1 is stored rotated: work in the upright page's coordinates
    txt = []
    for w in W:
        r = pymupdf.Rect(w[:4]) * m
        txt.append((r.x0, r.y0, r.x1, r.y1, w[4]))
    txt.sort(key=lambda w: (round(w[1]), w[0]))
    # region titles for word headers (DTU 2024): the nearest title above a header line
    titles = []
    for i, w in enumerate(txt):
        s = w[4].lower()
        if s == 'outside':
            titles.append((w[1], 'O'))
        elif s == 'delhi' and i + 1 < len(txt) and txt[i + 1][4].lower().startswith('region') and not (i and txt[i - 1][4].lower() == 'outside'):
            titles.append((w[1], 'D'))
    def region_at(y):
        above = [t for t in titles if t[0] < y + 2]
        return max(above)[1] if above else 'D'
    heads = []
    for w in txt:
        c = norm_cat(w[4], region_at(w[1])) if w[4].upper() in WORDS else norm_cat(w[4])
        if c:
            heads.append(((w[0] + w[2]) / 2, (w[1] + w[3]) / 2, c))
    if len(heads) < 3:
        return {}
    lines = sorted({round(h[1] / 14) for h in heads})
    blocks = []
    for ln in lines:
        hs = [h for h in heads if round(h[1] / 14) == ln]
        if len(hs) >= 3:
            blocks.append((min(h[1] for h in hs), hs))
    if not blocks:
        return {}
    def block_for(y):
        above = [b for b in blocks if b[0] < y - 3]
        return max(above, key=lambda b: b[0]) if above else None
    out = {}
    for b in blocks:
        first_x = min(h[0] for h in b[1]) - 14
        nxt = min([bb[0] for bb in blocks if bb[0] > b[0]] + [1e9])
        # anchors: label words left of the first category column, below this header and above the next one
        lab = [w for w in txt if w[2] < first_x + 6 and b[0] + 4 < w[1] < nxt - 4]
        anchors = {}
        for w in lab:
            key = round((w[1] + w[3]) / 2)
            anchors.setdefault(key, []).append(w)
        rows = []
        for y, ws in sorted(anchors.items()):
            ws.sort(key=lambda w: w[0])
            if univ == 'DTU':
                sno = [w[4] for w in ws if re.fullmatch(r'\d{1,2}', w[4]) and w[0] < 95]
                name = ' '.join(w[4] for w in ws if not re.fullmatch(r'\d{1,2}', w[4]))
                rows.append([y, sno[0] if sno else None, name])
            else:
                s = re.sub(r'[\s*]', '', ws[0][4]).upper()
                if re.fullmatch(r'[A-Z]{2,5}(-[A-Z0-9]{2,4})?', s) and s not in ('CATEGORY', 'BRANCH', 'COURSE'):
                    rows.append([y, s.replace('-', '').replace('O', '0') if univ == 'DSEU' and '-' in s else s.replace('-', ''), ''])
        if not rows:
            continue
        for w in txt:
            if not re.fullmatch(r'\d{2,7}', w[4]):
                continue
            x, y = (w[0] + w[2]) / 2, (w[1] + w[3]) / 2
            if x < first_x or not (b[0] + 4 < y < nxt - 4):
                continue
            r = min(rows, key=lambda r: abs(r[0] - y))
            if abs(r[0] - y) > 8:
                continue
            cat = min(b[1], key=lambda h: abs(h[0] - x))
            if abs(cat[0] - x) > 26:
                continue
            key = ('S' + r[1]) if (univ == 'DTU' and r[1]) else (r[1] if univ != 'DTU' else 'N:' + r[2])
            if cat[2] in KEEP:
                out.setdefault(key, {}).setdefault(cat[2], int(w[4]))
    return out


def parse_words(univ, path):
    doc = pymupdf.open(path)
    res = {}
    for page in doc:
        for k, v in words_across(page, univ).items():
            for c, r in v.items():
                res.setdefault(k, {}).setdefault(c, r)
    names = dtu_names(doc) if univ == 'DTU' else {}
    return {'rows': res, 'names': names}
