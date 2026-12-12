"""Connected chapters for the Science and Maths Studios (Class 10) and the Physics, Chemistry and Maths Studios (Class 11 and 12): Revise first, Related and Where this leads.
The edges are in app/data/studio_xref.py; the within-class links of the Class 12 content maps are read from where they already live."""
from app.data.studio_xref import EDGES, ORGANIC

SUBJECT = {'p': ('Physics', '🧲'), 'c': ('Chemistry', '⚗️'), 'm': ('Maths', '📐'), 'o': ('Chemistry', '⚗️'), 'a': ('Accountancy', '📒'), 's': ('Science', '🔬'), 't': ('Maths', '📐')}
WHERE = {'tm10': ('Maths Studio (TN Class 10)', 'Unit'), 'ts10': ('Science Studio (TN Class 10)', 'Unit'), 'tp12': ('Physics Studio (TN Class 12)', 'Unit'),
         'tc12': ('Chemistry Studio (TN Class 12)', 'Unit')}   # studios whose cards need their own name and say Unit, not Ch

KEY_SUBJECT = {'ts10': ('Science', '🔬'), 'tp12': ('Physics', '🧲'), 'tc12': ('Chemistry', '⚗️')}   # studios whose key does not start with their subject letter


def _subject(key):
    return KEY_SUBJECT.get(key) or SUBJECT[key[0]]


def _studios():
    from app.services import accountancy11_studio, chemistry11_studio, chemistry_studio, maths10_studio, maths11_studio, maths12_studio, physics11_studio, physics_studio, science10_studio, tnchemistry12_studio, tnmaths10_studio, tnphysics12_studio, tnscience10_studio
    return {'p11': (11, 'main.physics11_chapter', physics11_studio.CHAPTERS), 'p12': (12, 'main.physics_chapter', physics_studio.CHAPTERS),
            'c11': (11, 'main.chemistry11_chapter', chemistry11_studio.current()), 'c12': (12, 'main.chemistry_chapter', chemistry_studio.CHAPTERS),
            'm11': (11, 'main.maths11_chapter', maths11_studio.current()), 'm12': (12, 'main.maths12_chapter', maths12_studio.CHAPTERS),
            'a11': (11, 'main.accountancy11_chapter', accountancy11_studio.current()),
            's10': (10, 'main.science10_chapter', science10_studio.current()), 'm10': (10, 'main.maths10_chapter', maths10_studio.current()),
            'tm10': (10, 'main.tnmaths10_chapter', tnmaths10_studio.current()), 'ts10': (10, 'main.tnscience10_chapter', tnscience10_studio.current()),
            'tp12': (12, 'main.tnphysics12_chapter', tnphysics12_studio.current()),
            'tc12': (12, 'main.tnchemistry12_chapter', tnchemistry12_studio.current())}


def edges():
    from app.services import maths12_studio, studio_map
    out = list(EDGES)
    for key, links in (('p12', studio_map.PHYSICS['links']), ('c12', studio_map.CHEMISTRY['links']), ('m12', maths12_studio.LINKS)):
        for a, b, why in links:
            k = lambda x: ('org.' + x) if x in ORGANIC else key + '.' + x  # noqa: E731
            out.append((k(a), k(b), why, 'b'))
    return out


def _card(ref, why, studios, url_for):
    s, cid = ref.split('.')
    if s == 'org':
        n, title = ORGANIC[cid]
        return dict(subject='Chemistry', icon='⚗️', cls=12, n=n, title=title, why=why, url=url_for('main.organic_studio'), where='Organic Chemistry Studio')
    cls, endpoint, chapters = studios[s]
    ch = next((c for c in chapters if c['id'] == cid), None)
    if not ch or not ch.get('live', True):
        return None
    subject, icon = _subject(s)
    where, lab = WHERE.get(s, ('%s Studio (Class %d)' % (subject, cls), 'Ch'))
    return dict(subject=subject, icon=icon, cls=cls, n=ch['n'], lab=lab, title=ch['title'], why=why, url=url_for(endpoint, slug=ch['slug']), where=where)


def connected(key, chid, url_for):
    """{'before': [...], 'related': [...], 'after': [...]} for the chapter `chid` of studio `key` (p11, p12, c11, c12, m11, m12, a11, s10, m10, tm10, ts10, tp12, tc12)."""
    me, studios, out = key + '.' + chid, _studios(), {'before': [], 'related': [], 'after': []}
    seen = set()
    for a, b, why, kind in edges():
        if me not in (a, b):
            continue
        other = b if a == me else a
        slot = 'related' if kind == 'r' else ('before' if b == me else 'after')
        if (slot, other) in seen:
            continue
        card = _card(other, why, studios, url_for)
        if card:
            seen.add((slot, other))
            out[slot].append(card)
    subj = _subject(key)[0]
    for v in out.values():
        v.sort(key=lambda c: (c['subject'] != subj, c['cls'], c['subject'], c['n']))
    return out
