"""Answer writing pages (members): one page per learning studio, at /answer-writing/<studio>, on how to write answers that score well.

Each page shows the board's paper pattern and how step marks are given, then six questions of the kinds the paper asks, each answered four ways
(Poor, Medium, Good, Excellent) on a handwritten-style ruled answer sheet with the examiner's marks in the margin, what separates the four answers
in understanding the concept and in reading the question, exam tips, common mistakes, careless mistakes, and a printable infographic sheet.

The answers are written by EduAakashaA to teach, in a handwriting typeface: they are not scans of real students' scripts, and the marking schemes
on the sheets are illustrative, written in the style of the board's own schemes (the paper pattern itself is the board's, with its source named).

One data file per studio, static/js/aw/<studio>.js, sets window.AW (shape and checks in tools/answer_writing/check.js, run by
tests/test_answer_writing.py). It is drawn by static/js/answer_writing.js with the styles in static/css/answer_writing.css, on
templates/answer_writing.html. A studio's page exists only once its data file does, so studios can be added one at a time. The studio keys are
the ones of services/studio_extras.py, and every chapter page with the add-on tabs links to its studio's page (templates/_sx_tabs.html).

The EduAakashaA mascot (static/img/mascot/eduaakashaa-cube.webp) guides the student through the chapters on the page: links() gives the page the
studio's chapter pages, so each question's chapter links back to the chapter in its studio."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js', 'aw')

# studio key: (hub endpoint, studio name, eyebrow line, board)
STUDIOS = {
    'physics': ('main.physics_studio', 'Physics Studio (Class 12)', 'CBSE Class 12 · Physics', 'CBSE'),
    'chemistry': ('main.chemistry_studio', 'Chemistry Studio (Class 12)', 'CBSE Class 12 · Chemistry', 'CBSE'),
    'maths12': ('main.maths12_studio', 'Maths Studio (Class 12)', 'CBSE Class 12 · Mathematics', 'CBSE'),
    'tnphysics12': ('main.tnphysics12_studio', 'Physics Studio (TN Class 12)', 'Tamil Nadu +2 · Physics', 'TN'),
    'tnchemistry12': ('main.tnchemistry12_studio', 'Chemistry Studio (TN Class 12)', 'Tamil Nadu +2 · Chemistry', 'TN'),
    'maths10': ('main.maths10_studio', 'Maths Studio (CBSE Class 10)', 'CBSE Class 10 · Mathematics', 'CBSE'),
    'science10': ('main.science10_studio', 'Science Studio (CBSE Class 10)', 'CBSE Class 10 · Science', 'CBSE'),
    'tnmaths10': ('main.tnmaths10_studio', 'Maths Studio (TN Class 10)', 'Tamil Nadu SSLC · Mathematics', 'TN'),
    'tnscience10': ('main.tnscience10_studio', 'Science Studio (TN Class 10)', 'Tamil Nadu SSLC · Science', 'TN'),
    'physics11': ('main.physics11_studio', 'Physics Studio (Class 11)', 'CBSE Class 11 · Physics', 'CBSE'),
    'chemistry11': ('main.chemistry11_studio', 'Chemistry Studio (Class 11)', 'CBSE Class 11 · Chemistry', 'CBSE'),
    'maths11': ('main.maths11_studio', 'Maths Studio (Class 11)', 'CBSE Class 11 · Mathematics', 'CBSE'),
    'accountancy11': ('main.accountancy11_studio', 'Accountancy Studio (Class 11)', 'CBSE Class 11 · Accountancy', 'CBSE'),
    'maths7': ('main.maths_studio', 'Maths Studio (Class 7)', 'Class 7 · Mathematics', 'CBSE'),
    'science7': ('main.science_studio', 'Science Studio (Class 7)', 'Class 7 · Science', 'CBSE'),
}
ORDER = list(STUDIOS)

# studio key: (services module with CHAPTERS and maybe current(), chapter endpoint): the chapter pages the mascot's chapter guide links to.
# Chemistry Class 12's organic chapters (7 to 9) are taught in the Organic Chemistry Studio, so its questions on them link to that Study Guide.
CHAPTER_PAGES = {
    'physics': ('physics_studio', 'main.physics_chapter'), 'chemistry': ('chemistry_studio', 'main.chemistry_chapter'),
    'maths12': ('maths12_studio', 'main.maths12_chapter'), 'tnphysics12': ('tnphysics12_studio', 'main.tnphysics12_chapter'),
    'tnchemistry12': ('tnchemistry12_studio', 'main.tnchemistry12_chapter'), 'maths10': ('maths10_studio', 'main.maths10_chapter'),
    'science10': ('science10_studio', 'main.science10_chapter'), 'tnmaths10': ('tnmaths10_studio', 'main.tnmaths10_chapter'),
    'tnscience10': ('tnscience10_studio', 'main.tnscience10_chapter'), 'physics11': ('physics11_studio', 'main.physics11_chapter'),
    'chemistry11': ('chemistry11_studio', 'main.chemistry11_chapter'), 'maths11': ('maths11_studio', 'main.maths11_chapter'),
    'accountancy11': ('accountancy11_studio', 'main.accountancy11_chapter'), 'maths7': ('maths_studio', 'main.maths_chapter'),
    'science7': ('science_studio', 'main.science_chapter'),
}
OTHER = {'chemistry': ('main.organic_guide', 'Organic Chemistry Studio')}
MASCOT = 'img/mascot/eduaakashaa-cube.webp'


def path(studio):
    return os.path.join(_JS, '%s.js' % studio)


def ready(studio):
    return studio in STUDIOS and os.path.exists(path(studio))


def links(studio, url_for):
    """The studio's live chapter pages, for the mascot's chapter guide: {'chapters': {'6': [title, url], ...}, 'other': [name, url]}.
    static/js/answer_writing.js links a question to the chapter whose number starts its chapter line ('Chapter 6 · ...', 'Unit 9 · ...')
    and whose title is in that line; a question with no such chapter links to 'other' (the studio itself, or for Chemistry the organic studio)."""
    import importlib
    mod_name, endpoint = CHAPTER_PAGES[studio]
    mod = importlib.import_module('app.services.' + mod_name)
    chapters = mod.current() if hasattr(mod, 'current') else mod.CHAPTERS
    out = {str(c['n']): [c['title'], url_for(endpoint, slug=c['slug'])] for c in chapters if c.get('live', True)}
    hub, name = OTHER.get(studio, STUDIOS[studio][:2])
    return {'chapters': out, 'other': [name, url_for(hub)]}


def page(studio):
    """What templates/answer_writing.html needs, or None when the studio has no page yet."""
    if not ready(studio):
        return None
    hub, name, eye, board = STUDIOS[studio]
    return {'studio': studio, 'hub': hub, 'name': name, 'eye': eye, 'board': board, 'file': 'js/aw/%s.js' % studio, 'mascot': MASCOT,
            'others': [(k, STUDIOS[k][1]) for k in ORDER if k != studio and ready(k)]}
