"""CBSE Class 7 Science and Mathematics as the EduPulse Reinforcement exam track 'CBSE7'.

The questions are the levelled chapter questions of the Science Studio and Maths Studio (Class 7), read from the question banks that
tools/studio7/build_bank.js writes to app/static/data/. Chapters follow NCERT Curiosity (Science) and Ganita Prakash (Mathematics).
"""
import hashlib
import json
import os

from app.extensions import db
from app.services import maths_studio, science_studio

EXAM = 'CBSE7'
LABEL = 'CBSE7 (Class 7 Science and Maths)'
LETTERS = 'ABCD'
_DATA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'data')
SUBJECTS = (('Mathematics', 'M', maths_studio, 'maths7_bank.json', 'Ganita Prakash'), ('Science', 'S', science_studio, 'science7_bank.json', 'Curiosity'))
# a chapter that builds directly on an earlier one (chapter number -> earlier chapter number); used in "targeted review" suggestions
PREREQ = {'M': {4: 2, 9: 7, 12: 3, 14: 5, 15: 4}, 'S': {}}
EST_SEC = {1: 60, 2: 90, 3: 120}                         # the same time per question as the studio mock tests


def _n(ch):
    return int(ch['id'][2:])


def code(prefix, n):
    return '%s%02d' % (prefix, n)


def taxonomy():
    """{subject: [(code, chapter, prereq code)]} in textbook order."""
    out = {}
    for subj, prefix, mod, _f, _book in SUBJECTS:
        out[subj] = [(code(prefix, _n(c)), c['title'], code(prefix, PREREQ[prefix][_n(c)]) if _n(c) in PREREQ[prefix] else None) for c in sorted(mod.CHAPTERS, key=_n)]
    return out


def bank():
    """Every question as a dict: qid, subject, chapter, n, level, stem, options, ans (0-3), why, book. The qid comes from the question text, so it stays the
    same when questions are reordered or new ones are added to a chapter."""
    out, seen = [], set()
    for subj, prefix, mod, fname, book in SUBJECTS:
        chapters = {c['id']: c for c in mod.CHAPTERS}
        try:
            rows = json.load(open(os.path.join(_DATA, fname), encoding='utf-8'))['q']
        except (OSError, ValueError, KeyError):
            continue
        for q in rows:
            ch = chapters.get(q['c'])
            if not ch:
                continue
            qid = 'C7%s%02d-%s' % (prefix, _n(ch), hashlib.sha1(q['q'].encode('utf-8')).hexdigest()[:8])
            if qid in seen:
                continue
            seen.add(qid)
            out.append({'qid': qid, 'subject': subj, 'chapter': ch['title'], 'n': _n(ch), 'level': q['l'], 'stem': q['q'], 'options': q['o'], 'ans': q['a'], 'why': q['why'], 'book': book})
    return out


def seed_reinforcement():
    """Idempotent: add the taxonomy and the questions to EduPulse Reinforcement as approved questions of the CBSE7 track. Returns how many were added."""
    from app.models_reinforce import RfQuestion, RfTaxonomy
    from app.services.reinforce import sanitize
    for subj, rows in taxonomy().items():
        for pos, (cd, name, pre) in enumerate(rows):
            if not RfTaxonomy.query.filter_by(exam=EXAM, subject=subj, chapter=name).first():
                db.session.add(RfTaxonomy(exam=EXAM, subject=subj, chapter=name, code=cd, prereq=pre, position=pos))
    db.session.flush()
    have = {r[0] for r in db.session.query(RfQuestion.qid).filter(RfQuestion.exam == EXAM).all()}
    n = 0
    for q in bank():
        if q['qid'] in have:
            continue
        db.session.add(RfQuestion(qid=q['qid'], exam=EXAM, subject=q['subject'], chapter=q['chapter'], topic=q['chapter'], concept=q['chapter'], difficulty=q['level'], qtype='mcq',
                                  stem=sanitize(q['stem']), options_json=json.dumps([sanitize(o) for o in q['options']]), answer_json=json.dumps(LETTERS[q['ans']]),
                                  explanation='<p>%s</p>' % sanitize(q['why']), misconception='', marks=1, neg_marks=0, est_sec=EST_SEC.get(q['level'], 90),
                                  source='EduAakashaa original (CBSE Class 7 %s, NCERT %s chapter %d)' % (q['subject'], q['book'], q['n']), status='approved'))
        n += 1
    db.session.commit()
    return n
