"""Quick sheet, Tips and tricks and Infographic tabs for studio chapter pages (members), shared by every studio.

One data file per chapter, static/js/sx/<studio>_<id>.js, sets window.SX = { studio, id, sheet, tips, map } (any of the three may be left
out, see STUDIOS). It is drawn by the shared engine static/js/studio_extras.js with the figure kit static/js/studio_figs.js and the styles in
static/css/studio_extras.css. The chapter templates include _sx_tabs.html (buttons), _sx_panels.html (panels) and _sx_scripts.html (scripts)
after {% set sx = sx_tabs('<studio>', ch) %}. A tab shows only when the chapter's data file exists, so chapters can be added one at a time.
The shape of each part, and the checks, are in tools/studio_extras/check.js (run by tests/test_studio_extras.py).

The engines of the studios show the panel whose data-panel matches the tab and ignore tabs they do not know, so no engine changes are needed.
TN Class 10 Maths and TN Class 12 Chemistry already have their own Quick sheet and Tips tabs (tnmaths10_sheet_*, tnchemistry12_tips_* and so on),
so here they get the Infographic only. TN Class 10 Science has its quick-reference sheet as a page of its own (tnscience10_sheet), so here it gets
Tips and tricks and the Infographic."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js', 'sx')
# Thinking lab tab (static/js/studio_think.js): one data file per chapter, static/js/think/<studio>_<id>.js, setting window.TK. The tab shows
# only when that file exists, in any studio listed in STUDIOS. Shape and checks: tools/studio_think/check.js (tests/test_studio_think.py).
_THINK = os.path.join(os.path.dirname(_JS), 'think')
THINK_LABEL = '🎯 Thinking lab'

# studio key: (parts this add-on draws, short subject line for the sheet headers, footer name of the studio, word for a chapter)
STUDIOS = {
    'physics': (('info', 'tips', 'map'), 'Class 12 Physics', 'Physics Studio (Class 12)', 'Chapter'),
    'chemistry': (('info', 'tips', 'map'), 'Class 12 Chemistry', 'Chemistry Studio (Class 12)', 'Chapter'),
    'maths12': (('info', 'tips', 'map'), 'Class 12 Maths', 'Maths Studio (Class 12)', 'Chapter'),
    'physics11': (('info', 'tips', 'map'), 'Class 11 Physics', 'Physics Studio (Class 11)', 'Chapter'),
    'chemistry11': (('info', 'tips', 'map'), 'Class 11 Chemistry', 'Chemistry Studio (Class 11)', 'Chapter'),
    'maths11': (('info', 'tips', 'map'), 'Class 11 Maths', 'Maths Studio (Class 11)', 'Chapter'),
    'accountancy11': (('info', 'tips', 'map'), 'Class 11 Accountancy', 'Accountancy Studio (Class 11)', 'Chapter'),
    'maths10': (('info', 'tips', 'map'), 'Class 10 Maths', 'Maths Studio (CBSE Class 10)', 'Chapter'),
    'science10': (('info', 'tips', 'map'), 'Class 10 Science', 'Science Studio (CBSE Class 10)', 'Chapter'),
    'tnphysics12': (('info', 'tips', 'map'), '+2 Physics', 'Physics Studio (TN Class 12)', 'Unit'),
    'tnscience10': (('tips', 'map'), 'Class 10 Science', 'Science Studio (TN Class 10)', 'Unit'),
    'tnmaths10': (('map',), 'Class 10 Maths', 'Maths Studio (TN Class 10)', 'Unit'),
    'tnchemistry12': (('map',), '+2 Chemistry', 'Chemistry Studio (TN Class 12)', 'Unit'),
    'maths7': (('info', 'tips'), 'Class 7 Maths', 'Maths Studio (Class 7)', 'Chapter'),
    'science7': (('info', 'tips'), 'Class 7 Science', 'Science Studio (Class 7)', 'Chapter'),
}
LABELS = {'info': '🗂️ Quick sheet', 'tips': '💡 Tips and tricks', 'map': '🧠 Infographic'}


def path(studio, cid):
    return os.path.join(_JS, '%s_%s.js' % (studio, cid))


def think_path(studio, cid):
    return os.path.join(_THINK, '%s_%s.js' % (studio, cid))


def tabs(studio, ch):
    """What the chapter page needs to draw the add-on tabs: {} when the chapter has no data file yet, so the page shows nothing extra."""
    cfg = STUDIOS.get(studio)
    cid = ch.get('id') if isinstance(ch, dict) else None
    if not cfg or not cid:
        return {}
    has_sx, has_think = os.path.exists(path(studio, cid)), os.path.exists(think_path(studio, cid))
    if not has_sx and not has_think:
        return {}
    parts, subject, name, word = cfg
    parts = list(parts) if has_sx else []
    return {'studio': studio, 'id': cid, 'parts': parts, 'labels': [(p, LABELS[p]) for p in parts] + ([('think', THINK_LABEL)] if has_think else []),
            'eye': '%s %s' % (word, ch.get('n', '')), 'subject': subject, 'name': name,
            'title': '%s %s: %s' % (word, ch.get('n', ''), ch.get('title', '')), 'file': 'js/sx/%s_%s.js' % (studio, cid) if has_sx else '',
            'think': 'js/think/%s_%s.js' % (studio, cid) if has_think else ''}
