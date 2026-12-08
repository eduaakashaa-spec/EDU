"""EduPulse Reinforcement, exam track CBSE7 (Class 7 Science and Maths): taxonomy, question bank seeded from the studio banks, levels, answer keys,
and a mentor assigning Class 7 practice that the student can open.
Run from college-predictor/:  python tests/test_cbse7_reinforce.py"""
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.models_reinforce import RfAssignment, RfAssignmentStudent, RfQuestion, RfStudent, RfTaxonomy  # noqa: E402
from app.services import cbse7, maths_studio, reinforce as rf, science_studio  # noqa: E402

app = create_app()
app.config['TESTING'] = True
B = '/edupulse-reinforce'
E = cbse7.EXAM
assert E in rf.EXAMS and rf.exam_of(E) == E and len(E) <= 8

bank = cbse7.bank()
assert len(bank) > 800 and len({q['qid'] for q in bank}) == len(bank)
assert [q['qid'] for q in bank] == [q['qid'] for q in cbse7.bank()]                     # stable ids
tax = cbse7.taxonomy()
assert len(tax['Mathematics']) == len(maths_studio.CHAPTERS) == 15 and len(tax['Science']) == len(science_studio.CHAPTERS) == 12
codes = [c for rows in tax.values() for c, _n, _p in rows]
assert len(set(codes)) == 27 and all(p is None or p in codes for rows in tax.values() for _c, _n, p in rows)
assert all(len(n) <= 80 for rows in tax.values() for _c, n, _p in rows)
for subj in tax:
    for _c, name, _p in tax[subj]:
        for lv in (1, 2, 3):
            assert sum(1 for q in bank if q['subject'] == subj and q['chapter'] == name and q['level'] == lv) >= 10, (subj, name, lv)

with app.app_context():
    db.create_all()
    pw = lambda: bcrypt.generate_password_hash('x').decode()
    for n_, e, t in (('Mentor', 'm@x.com', 'ea_mentor'), ('Kid Seven', 'k7@x.com', 'premium')):
        db.session.add(User(name=n_, email=e, tier=t, password_hash=pw()))
    db.session.commit()
    assert cbse7.seed_reinforcement() == len(bank)
    assert cbse7.seed_reinforcement() == 0                                              # idempotent
    assert RfTaxonomy.query.filter_by(exam=E).count() == 27
    assert rf.approved(E).count() == len(bank)
    by = {q['qid']: q for q in bank}
    for r in RfQuestion.query.filter_by(exam=E).all():
        q = by[r.qid]
        assert r.qtype == 'mcq' and r.difficulty == q['level'] and r.marks == 1 and not r.neg_marks and r.status == 'approved'
        assert json.loads(r.answer_json) == 'ABCD'[q['ans']] and len(json.loads(r.options_json)) == 4 and r.explanation.startswith('<p>') and r.stem
        assert '<script' not in r.stem.lower()
    assert rf.chapter_row(E, 'Finding the Unknown').prereq == 'M04'
    uid = {u.email: u.id for u in User.query.all()}
    rs = RfStudent(user_id=uid['k7@x.com'], mentor_id=uid['m@x.com'], exam=E, grade='Class 7')
    db.session.add(rs)
    db.session.commit()
    RS = rs.id


def login(email):
    c = app.test_client()
    assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


mentor, kid = login('m@x.com'), login('k7@x.com')
for u in ('/mentor/assign', '/mentor/bank?exam=' + E, '/mentor/students', '/mentor'):
    r = mentor.get(B + u)
    assert r.status_code == 200 and b'CBSE7' in r.data, u
assert b'Working with Fractions' in mentor.get(B + '/mentor/bank?exam=' + E + '&chapter=Working+with+Fractions').data

base = {'exam': E, 'n': 6, 'selection': 'filter', 'popup': 'dismissible', 'release': 'after_submit', 'allow_remind': 'on', 'students': [str(RS)]}
for title, subj, ch in (('Fractions daily', 'Mathematics', 'Working with Fractions'), ('Heat daily', 'Science', 'Heat Transfer in Nature')):
    assert any(n == ch for _c, n, _p in tax[subj]), ch
    r = mentor.post(B + '/mentor/assign', data=dict(base, title=title, subject=subj, chapter=ch, mix1='2', mix2='2', mix3='2'))
    assert r.status_code == 302, r.data[:300]
    with app.app_context():
        a = RfAssignment.query.filter_by(title=title).one()
        x = RfAssignmentStudent.query.filter_by(assignment_id=a.id, student_id=RS).one()
        qs = [db.session.get(RfQuestion, i.question_id) for i in x.items]
        assert len(qs) == 6 and all(q.exam == E and q.chapter == ch for q in qs)
        assert sorted(q.difficulty for q in qs) == [1, 1, 2, 2, 3, 3], [q.difficulty for q in qs]
r = mentor.post(B + '/mentor/assign', data=dict(base, exam='JEE', title='Wrong track'))            # a Class 7 student is not offered JEE practice
assert r.status_code == 200 and b'same exam track' in r.data
home = kid.get('/member-home')
assert b'rf-popup' in home.data
assert kid.get(B + '/').status_code == 200 and b'Fractions daily' in kid.get(B + '/').data
print('test_cbse7_reinforce: OK')
