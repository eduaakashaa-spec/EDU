"""JEE Main Studio: past JEE Main questions filed under the Class 11 and 12 Physics, Chemistry and Maths Studio chapters.

The question list is app/data/jee_studio.json, built by tools/jee_studio/build.py from the EduPulse-JEE paper files
(app/data/jee_mock/data). Only questions with an NTA final-key answer are in it; dropped and bonus questions are left out.
A chapter key is <studio>.<chapter id> (p11.ch3, c12.ch2, m12.ch7), org.<id> for the five Class 12 organic chapters
(Organic Chemistry Studio) or x.<id> for JEE topics with no studio chapter (EXTRA below)."""
import base64
import json
import os
from functools import lru_cache

from app.data.studio_xref import ORGANIC

_DATA = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')
_PAPERS = os.path.join(_DATA, 'jee_mock', 'data')

SUBJECTS = [('p', 'Physics', '🧲', ['p11', 'p12']), ('c', 'Chemistry', '⚗️', ['c11', 'c12', 'org', 'x']), ('m', 'Maths', '📐', ['m11', 'm12'])]
GROUP_LABEL = {'p11': 'Class 11', 'p12': 'Class 12', 'c11': 'Class 11', 'c12': 'Class 12', 'org': 'Class 12 · Organic',
               'x': 'In JEE Main, not a studio chapter', 'm11': 'Class 11', 'm12': 'Class 12'}

# JEE Main topics with no chapter in the current (rationalised) NCERT Class 11 and 12 books, and the studio chapter nearest to each.
EXTRA = {
    'x.pblock': dict(n='', title='p-Block and s-Block Elements', icon='🧱', near='c11.ch3',
                     desc='Group 13 to 18 and alkali-metal chemistry: oxidation states, the inert pair effect, hydrides, oxides and halogens. JEE Main still asks it; the NCERT Class 11 and 12 books no longer have the chapter.'),
    'x.prac': dict(n='', title='Lab Tests and Salt Analysis', icon='🧫', near='c12.ch4',
                   desc='Qualitative analysis of cations and anions, the borax bead and brown ring tests, and tests for organic functional groups, from the JEE Main syllabus unit on practical chemistry.'),
}


@lru_cache(maxsize=1)
def _index():
    try:
        with open(os.path.join(_DATA, 'jee_studio.json'), encoding='utf-8') as f:
            return json.load(f)
    except (OSError, ValueError):
        return {'papers': {}, 'chapters': {}}


@lru_cache(maxsize=40)
def _paper(y):
    if y not in _index()['papers']:
        return None
    with open(os.path.join(_PAPERS, y + '.json'), encoding='utf-8') as f:
        d = json.load(f)
    return {q['n']: q for q in d['qs']}


def _studios():
    from app.services.studio_xref import _studios as s
    return s()


def slug(key):
    return key.replace('.', '-')


def _meta(key, studios, url_for):
    """Title, icon, class and the studio page to revise in, for one chapter key; None if the key is unknown."""
    s, cid = key.split('.', 1)
    if s == 'org':
        if cid not in ORGANIC:
            return None
        n, title = ORGANIC[cid]
        return dict(key=key, subject='Chemistry', cls=12, n=n, title=title, icon='🧬', live=True,
                    studio='Organic Chemistry Studio', studio_url=url_for('main.organic_studio'))
    if s == 'x':
        e = EXTRA.get(key)
        if not e:
            return None
        near = _meta(e['near'], studios, url_for)
        return dict(key=key, subject='Chemistry', cls=None, n='', title=e['title'], icon=e['icon'], desc=e['desc'], live=True,
                    studio='Nearest: %s (Class %s, Ch %s)' % (near['title'], near['cls'], near['n']), studio_url=near['studio_url'])
    if s not in studios or s.startswith('a'):
        return None
    cls, endpoint, chapters = studios[s]
    ch = next((c for c in chapters if c['id'] == cid), None)
    if not ch:
        return None
    subject = {'p': 'Physics', 'c': 'Chemistry', 'm': 'Maths'}[s[0]]
    live = ch.get('live', True)
    return dict(key=key, subject=subject, cls=cls, n=ch['n'], title=ch['title'], icon=ch.get('icon', ''), live=live,
                studio='%s Studio (Class %d)' % (subject, cls), studio_url=url_for(endpoint, slug=ch['slug']) if live else None)


def hub(url_for):
    """Subjects, each with its chapter groups and every chapter with its question count (0 when JEE Main had none)."""
    idx, studios = _index(), _studios()
    out = []
    for letter, name, icon, groups in SUBJECTS:
        subj = dict(letter=letter, name=name, icon=icon, groups=[], total=0)
        for g in groups:
            if g == 'org':
                keys = ['org.' + k for k in sorted(ORGANIC, key=lambda k: ORGANIC[k][0])]
            elif g == 'x':
                keys = list(EXTRA)
            else:
                keys = ['%s.%s' % (g, c['id']) for c in studios[g][2]]
            items = []
            for k in keys:
                m = _meta(k, studios, url_for)
                if not m:
                    continue
                m['count'] = len(idx['chapters'].get(k, []))
                m['url'] = url_for('main.jee_studio_chapter', key=slug(k)) if m['count'] else None
                items.append(m)
                subj['total'] += m['count']
            subj['groups'].append(dict(label=GROUP_LABEL[g], items=items))
        out.append(subj)
    return out


def totals():
    idx = _index()
    papers = idx['papers'].values()
    return dict(questions=sum(len(v) for v in idx['chapters'].values()), papers=len(idx['papers']),
                nta=sum(1 for p in papers if p['src'] == 'nta'), retyped=sum(1 for p in papers if p['src'] == 'retyped'))


def _answer(q):
    acc = q.get('acc') or {}
    if 'sets' in acc:
        return {'t': 'MCQ', 'ok': sorted(acc['sets'])}
    return {'t': 'NAT', 'ok': acc.get('ranges', [])}


def chapter(key_slug, url_for):
    """The chapter's meta and its questions (newest papers first), or None for an unknown or empty chapter."""
    key = key_slug.replace('-', '.', 1)
    idx = _index()
    refs = idx['chapters'].get(key)
    if not refs:
        return None
    meta = _meta(key, _studios(), url_for)
    if not meta:
        return None
    qs = []
    for y, n in refs:
        q = (_paper(y) or {}).get(n)
        if not q:
            continue
        p = idx['papers'][y]
        item = dict(id='%s-%s' % (y, n), paper=p['title'], src=p['src'], n=n, t=q['t'], lvl=q.get('lvl'), disp=q.get('disp'),
                    answer=_answer(q), topic=q.get('chapter'))
        if q.get('img'):
            item.update(img=url_for('main.jee_studio_img', paper=y, n=n), w=q.get('w'), h=q.get('h'))
        else:
            item.update(stem=q.get('stem'), opts=q.get('opts'), fig=q.get('fig'), layout=q.get('layout'),
                        steps=q.get('steps') or [], note=q.get('note'), trap=q.get('trap'), svg=q.get('svg'))
        qs.append(item)
    meta['questions'] = qs
    meta['nta'] = sum(1 for q in qs if q['src'] == 'nta')
    meta['mcq'] = sum(1 for q in qs if q['t'] == 'MCQ')
    return meta


def image(y, n):
    """WebP bytes of an NTA question image, or None."""
    q = (_paper(y) or {}).get(n)
    img = (q or {}).get('img') or ''
    head, _, data = img.partition(',')
    if not data or 'base64' not in head:
        return None
    return base64.b64decode(data)


def link(studio_key, chid, url_for):
    """For a studio chapter page: {'count', 'url'} of its JEE Main questions, or None when there are none."""
    key = '%s.%s' % (studio_key, chid)
    n = len(_index()['chapters'].get(key, []))
    return dict(count=n, url=url_for('main.jee_studio_chapter', key=slug(key))) if n else None


# The two Class 11 organic chapters that open the Organic Chemistry Studio course (Chemistry Studio 11 keys).
ORGANIC_C11 = (('ch8', 8, 'General Organic Chemistry (GOC)'), ('ch9', 9, 'Hydrocarbons'))


def organic_links(url_for):
    """For the Organic Chemistry Studio: the two Class 11 organic chapters, then the five Class 12 ones, with their JEE Main question counts."""
    idx = _index()
    out = []
    for k, unit, title in ORGANIC_C11:
        n = len(idx['chapters'].get('c11.' + k, []))
        out.append(dict(n=unit, cls=11, label='Class 11 · Unit %d' % unit, title=title, count=n,
                        url=url_for('main.jee_studio_chapter', key='c11-' + k) if n else None))
    for k in sorted(ORGANIC, key=lambda k: ORGANIC[k][0]):
        n = len(idx['chapters'].get('org.' + k, []))
        out.append(dict(n=ORGANIC[k][0], cls=12, label='Class 12 · Ch %d' % ORGANIC[k][0], title=ORGANIC[k][1], count=n,
                        url=url_for('main.jee_studio_chapter', key='org-' + k) if n else None))
    return out
