"""Mock tests: one list of every mock test, previous-year paper and practice set the portal offers members (Member Home -> Mock tests).

Nothing is stored here. Each test centre already has its own catalogue (app/services/<centre>.py); this module reads those catalogues, puts every
test into one shape and groups the centres by exam family, so a member sees everything in one place and opens any test in one click.

    {'title', 'kind', 'subject', 'questions', 'minutes', 'endpoint', 'args'}

The access rule is the centre's own Member Home tile (member_hub.CATEGORIES, by title): a premium centre is locked for a free member and links to
membership plans, and an admin's per-person exception (tool_access) applies exactly as on Member Home. A centre whose data cannot be read is
skipped and logged; the page still lists the rest.

Not listed, because they are not mock tests: the studio chapter quizzes, Daily Review / Daily 10, Reinforcement sets and the NID / NIFT studio
drawing tasks.
"""
import json
import logging
import os

from flask import url_for

from app.services import member_hub

log = logging.getLogger(__name__)

_DATA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data')

# exam families, in the order the tabs show them
GROUPS = [
    ('engineering', 'Engineering', 'JEE Main, BITSAT, CAET (IIT Delhi – Abu Dhabi) and JEE Paper 2 (B.Arch and B.Planning).'),
    ('medical', 'NEET and science', 'NEET and the IISER Aptitude Test.'),
    ('design', 'Design', 'UCEED, NID DAT and NIFT GAT.'),
    ('school', 'School and Olympiad', 'Tamil Nadu Class 10, Olympiads, Explorer for Grades 7 to 10 and Class 7 test builders.'),
    ('abroad', 'Study abroad', 'The SAT.'),
]

FULL, YEAR, SECTION, SET, SAMPLE = 'Full mock', 'Previous year paper', 'Section test', 'Practice set', 'Official sample'
KIND_ORDER = [FULL, YEAR, SAMPLE, 'Mixed mock', 'Half mock', 'Unit test', SECTION, SET, 'Discovery test', 'Exam taster', 'Skill set', 'Test builder', 'Free sample']


def _t(title, kind, subject, questions, minutes, endpoint, **args):
    return {'title': title, 'kind': kind, 'subject': subject or '', 'questions': questions, 'minutes': minutes, 'endpoint': endpoint, 'args': args}


def _n(t):
    q = t.get('qids')
    return len(q) if isinstance(q, (list, tuple)) else t.get('count')


# ---------------------------------------------------------------- one reader per centre
def _jee():
    from app.services import pulse_jee as pj
    out = []
    for p in pj.papers():
        if not p.get('ready'):
            continue
        kind = FULL if p.get('kind') == 'mock' else YEAR
        out.append(_t(p['title'], kind, 'Physics, Chemistry, Mathematics', p.get('n'), p.get('mins'), 'pulse_jee.home'))
    return out


def _uceed():
    d = os.path.join(_DATA, 'uceed_mock', 'data')
    years, mocks = [], []
    for f in sorted(os.listdir(d)):
        if not f.endswith('.json') or f == 'index.json':
            continue
        with open(os.path.join(d, f), encoding='utf-8') as fh:
            p = json.load(fh)
        qs, key = p.get('qs') or [], f[:-5]
        if key.startswith('M'):
            mocks.append(_t('EduAakashaa UCEED Mock %s' % key[1:], FULL, 'Part A', len(qs), p.get('mins'), 'pulse.mock_home'))
        else:
            years.append(_t('UCEED %s paper' % (p.get('year') or key), YEAR, 'Part A', len(qs), p.get('mins'), 'pulse.mock_home'))
    return mocks + sorted(years, key=lambda t: t['title'], reverse=True)


def _qid_centre(service, endpoint, kinds, subject_of=None, whole=''):
    """IAT, BITSAT, CAET, JEE Paper 2 and NID: tests() gives {id, title, kind, qids, minutes, ...}; each test has its own start page.
    `whole` names the subjects of a test that covers the whole paper (it has no subject of its own)."""
    def read():
        import importlib
        mod = importlib.import_module('app.services.' + service)
        return [_t(t['title'], kinds.get(t['kind'], SECTION), (subject_of or (lambda x: x.get('subject') or whole))(t), _n(t), t.get('minutes'), endpoint, tid=t['id'])
                for t in mod.tests()]
    return read


_PAPER2 = {'2A': 'B.Arch', '2B': 'B.Planning'}
_NID_PROG = {'B': 'B.Des', 'M': 'M.Des', 'BM': 'B.Des and M.Des'}


def _jeep2_subject(t):
    p = _PAPER2.get(t.get('paper'), '')
    return ', '.join(x for x in (p, t.get('subject')) if x) or 'B.Arch and B.Planning'


def _nid_subject(t):
    from app.services import nid
    prog = _NID_PROG.get(t.get('prog'), '')
    sec = nid.SEC.get(t.get('sec'), '') if t.get('sec') else ''
    return ', '.join(x for x in (prog, sec) if x)


def _catalogue_centre(service, endpoint, kinds, subject_of):
    """NEET, SAT, NIFT and Olympiad: catalogue() gives {id, title, kind, count, minutes, ...}; each test has its own start page."""
    def read():
        import importlib
        mod = importlib.import_module('app.services.' + service)
        return [_t(t['title'], kinds.get(t['kind'], SET), subject_of(mod, t), t.get('count'), t.get('minutes'), endpoint, tid=t['id'])
                for t in mod.catalogue()]
    return read


def _neet_subject(mod, t):
    if t.get('sec'):
        return mod.SEC.get(t['sec'], '')
    return 'Biology' if t['id'] == 'M-BIO' else ('Physics, Chemistry' if t['id'] == 'M-PC' else 'Physics, Chemistry, Biology')


def _sat_subject(mod, t):
    sec = t.get('sec') or ('RW' if 'RW' in t['id'] else ('MATH' if 'MATH' in t['id'] else ''))
    sec = mod.SEC.get(sec, '')
    dom = t.get('dom') or ''
    dom = mod.DOM_CODE.get(dom, dom)
    return ', '.join(x for x in (sec, dom) if x) or 'Reading and Writing, Math'


def _nift_subject(mod, t):
    if t.get('sec'):
        return mod.SEC_SHORT.get(t['sec'], '')
    p = t.get('prog') or ''
    return mod.PROGS.get(p, p)


def _oly_subject(mod, t):
    s = mod.SEC.get(t.get('sec'), '')
    return ('%s, %s' % (t['exam'], s)) if t.get('exam') else s


def _tn10():
    from app.services import tn10
    return [_t(t['title'], FULL if t['kind'] == 'full' else 'Unit test', t.get('subject'), _n(t), t.get('minutes'), 'pulse_tn10.take', mid=t['id'])
            for t in tn10.mocks()]


def _explorer():
    """The Explorer list depends on the student's grade band (7 to 8 or 9 to 10), chosen inside Explorer; the tests are the same kinds for both."""
    from app.services import explorer as ex
    kinds = {'discovery': 'Discovery test', 'taster': 'Exam taster', 'skill': 'Skill set'}
    out = []
    for t in ex.catalogue('9'):
        title = 'Discovery Test, Grades 7 to 10' if t['kind'] == 'discovery' else t['title']
        out.append(_t(title, kinds.get(t['kind'], SET), 'Grades 7 to 10', t.get('count'), t.get('minutes'), 'explorer.home'))
    return out


def _studio7():
    return [_t('Class 7 Maths mock test builder', 'Test builder', 'Mathematics, pick chapters and level', None, None, 'main.maths_mock'),
            _t('Class 7 Science mock test builder', 'Test builder', 'Science, pick chapters and level', None, None, 'main.science_mock')]


def _free():
    from app.services import free_mock as fm
    return [_t('%s free sample' % e['name'], 'Free sample', e.get('tag'), fm.SIZE, e.get('minutes'), 'free_mock.take', key=e['key']) for e in fm.EXAMS]


_YEARLY = {'full': FULL, 'year': YEAR, 'section': SECTION}
_CAT = {'mock': FULL, 'set': SET, 'year': YEAR, 'paper': YEAR}

# (key, group, exam, Member Home tile that sets access, centre page, reader). Order inside a group is the order on the page.
CENTRES = [
    ('jee', 'engineering', 'JEE Main', 'EduPulse-JEE Mock Test Centre', 'pulse_jee.home', _jee),
    ('bitsat', 'engineering', 'BITSAT', 'EduPulse-BITSAT Mock Test Centre', 'bitsat_mock.home', _qid_centre('bitsat', 'bitsat_mock.take', _YEARLY, whole='Physics, Chemistry, Mathematics, English, Logical Reasoning')),
    ('caet', 'engineering', 'CAET (IIT Delhi – Abu Dhabi)', 'EduPulse-CAET Mock Test Centre', 'caet_mock.home', _qid_centre('caet', 'caet_mock.take', dict(_YEARLY, pyq=YEAR), whole='Physics, Chemistry, Mathematics')),
    ('jeep2', 'engineering', 'JEE Paper 2 (B.Arch and B.Planning)', 'EduPulse-JEE Paper 2 Mock Test Centre', 'jeep2_mock.home',
     _qid_centre('jeep2', 'jeep2_mock.take', {'paper': YEAR, 'section': SECTION, 'mix': 'Mixed mock'}, _jeep2_subject)),
    ('neet', 'medical', 'NEET (UG)', 'EduPulse-NEET Mock Test Centre', 'neet_mock.home',
     _catalogue_centre('neet', 'neet_mock.take', _CAT, _neet_subject)),
    ('iat', 'medical', 'IISER Aptitude Test (IAT)', 'EduPulse-IAT Mock Test Centre', 'iat.home', _qid_centre('iat', 'iat.take', _YEARLY, whole='Biology, Chemistry, Mathematics, Physics')),
    ('uceed', 'design', 'UCEED', 'UCEED Mock Test Centre', 'pulse.mock_home', _uceed),
    ('nid', 'design', 'NID DAT', 'EduPulse-NID Mock Test Centre', 'nid_mock.home',
     _qid_centre('nid', 'nid_mock.take', {'full': FULL, 'official': SAMPLE, 'section': SECTION}, _nid_subject)),
    ('nift', 'design', 'NIFT GAT', 'EduPulse-NIFT Mock Test Centre', 'nift_mock.home', _catalogue_centre('nift', 'nift_mock.take', _CAT, _nift_subject)),
    ('tn10', 'school', 'Tamil Nadu Class 10', 'EduPulse-TN Class 10 Mock Test Centre', 'pulse_tn10.home', _tn10),
    ('olympiad', 'school', 'Olympiads', 'EduPulse-Olympiad Practice Centre', 'olympiad_mock.home',
     _catalogue_centre('olympiad', 'olympiad_mock.take', _CAT, _oly_subject)),
    ('explorer', 'school', 'Explorer, Grades 7 to 10', 'EduPulse-Explorer (Grades 7 to 10)', 'explorer.home', _explorer),
    ('studio7', 'school', 'Class 7 Maths and Science', 'Maths Studio (Class 7)', 'main.maths_studio', _studio7),
    ('sat', 'abroad', 'SAT', 'EduPulse-SAT Practice Centre', 'sat_mock.home', _catalogue_centre('sat', 'sat_mock.take', _CAT, _sat_subject)),
]
# the Class 7 science builder is gated by its own tile; everything else follows the centre's tile
TEST_TILE = {'main.science_mock': 'Science Studio (Class 7)'}

_cache = {}


def catalogue():
    """[{key, group, exam, tile, home, tests}] for every centre whose data could be read. Read once per process: the catalogues only change on deploy."""
    if 'centres' not in _cache:
        out = []
        for key, group, exam, tile, home, read in CENTRES:
            try:
                tests = read()
            except Exception:                       # one broken centre must not take the whole page down
                log.exception('mock tests: could not read the %s catalogue', key)
                continue
            tests.sort(key=lambda t: KIND_ORDER.index(t['kind']) if t['kind'] in KIND_ORDER else len(KIND_ORDER))
            if tests:
                out.append({'key': key, 'group': group, 'exam': exam, 'tile': tile, 'home': home, 'tests': tests})
        _cache['centres'] = out
    return _cache['centres']


def free_samples():
    if 'free' not in _cache:
        try:
            _cache['free'] = _free()
        except Exception:
            log.exception('mock tests: could not read the free samples')
            _cache['free'] = []
    return _cache['free']


def _tiles():
    return {t['title']: t for c in member_hub.CATEGORIES for t in c['tiles']}


def total():
    return sum(len(c['tests']) for c in catalogue())


def build(user):
    """The Mock tests page for this member: groups -> centres -> tests with a resolved link and lock state."""
    from app.services import tool_access
    tiles = _tiles()

    def is_open(title):
        tile = tiles.get(title)
        return True if tile is None else tool_access.can_open(user, tile)

    def link(endpoint, args):
        try:
            return url_for(endpoint, **args)
        except Exception:                           # endpoint renamed or removed: no link rather than a broken page
            return None

    plans = url_for('main.members_registration')
    groups = []
    for gkey, gtitle, gblurb in GROUPS:
        centres = []
        for c in catalogue():
            if c['group'] != gkey:
                continue
            c_open = is_open(c['tile'])
            tests = []
            for t in c['tests']:
                t_open = is_open(TEST_TILE.get(t['endpoint'], c['tile']))
                url = link(t['endpoint'], t['args'])
                if url is None:
                    continue
                tests.append({**t, 'locked': not t_open, 'url': url if t_open else plans})
            if not tests:
                continue
            kinds = []
            for t in tests:
                if t['kind'] not in kinds:
                    kinds.append(t['kind'])
            centres.append({**c, 'tests': tests, 'kinds': kinds, 'locked': not c_open, 'access': (tiles.get(c['tile']) or {}).get('access', 'free'),
                            'home_url': (link(c['home'], {}) if c_open else plans)})
        if centres:
            groups.append({'key': gkey, 'title': gtitle, 'blurb': gblurb, 'centres': centres,
                           'count': sum(len(c['tests']) for c in centres),
                           'open': sum(1 for c in centres for t in c['tests'] if not t['locked'])})
    return groups
