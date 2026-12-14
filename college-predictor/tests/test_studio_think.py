"""Thinking lab tab on studio chapter pages (services/studio_extras.py, static/js/studio_think.js, static/js/think/<studio>_<id>.js).
Checks every data file with tools/studio_think/check.js, that the tab shows only where a data file exists, and that the shared partials load the
Thinking lab styles and scripts. Needs no database. Run from college-predictor/:  python tests/test_studio_think.py"""
import importlib.util
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Loaded straight from its file so the test runs without the Flask app (the module uses only os).
_spec = importlib.util.spec_from_file_location('studio_extras', os.path.join(ROOT, 'app', 'services', 'studio_extras.py'))
sx = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(sx)

THINK = os.path.join(ROOT, 'app', 'static', 'js', 'think')
files = sorted(f for f in os.listdir(THINK) if f.endswith('.js'))
assert files, 'no Thinking lab data files'

# 1. Every data file belongs to a known studio and passes the content checker.
for f in files:
    studio, cid = f[:-3].rsplit('_', 1)
    assert studio in sx.STUDIOS, f
    assert re.fullmatch(r'ch\d+', cid), f
out = subprocess.run(['node', os.path.join(ROOT, 'tools', 'studio_think', 'check.js')], cwd=ROOT, capture_output=True, text=True)
assert out.returncode == 0, out.stdout[-3000:] + out.stderr[-2000:]
assert out.stdout.count('\nok ') + out.stdout.startswith('ok ') == len(files), out.stdout[-2000:]

# 2. The tab is added exactly where a data file exists, after the other tabs, and points at that file.
for f in files:
    studio, cid = f[:-3].rsplit('_', 1)
    t = sx.tabs(studio, {'id': cid, 'n': int(cid[2:]), 'title': 'x'})
    assert t and t['think'] == 'js/think/' + f, f
    assert t['labels'][-1] == ('think', sx.THINK_LABEL), f
    assert [k for k, _ in t['labels'][:-1]] == t['parts'], f
assert sx.tabs('physics', {'id': 'ch99', 'n': 99, 'title': 'x'}) == {}
assert sx.tabs('no-such-studio', {'id': 'ch1'}) == {}

# 3. The shared partials load the Thinking lab only when the chapter has it.
try:
    import jinja2
except ImportError:
    jinja2 = None
if jinja2:
    env = jinja2.Environment(loader=jinja2.FileSystemLoader(os.path.join(ROOT, 'app', 'templates')))
    env.globals['url_for'] = lambda endpoint, filename='': '/static/' + filename
    ch1 = sx.tabs('physics', {'id': 'ch1', 'n': 1, 'title': 'Electric Charges and Fields'})
    panels = env.get_template('_sx_panels.html').render(sx=ch1)
    scripts = env.get_template('_sx_scripts.html').render(sx=ch1)
    assert 'data-panel="think"' in panels and 'css/studio_think.css' in panels, panels
    assert scripts.index('js/think/physics_ch1.js') < scripts.index('js/studio_think.js'), scripts
    no_think = dict(ch1, think='', labels=ch1['labels'][:-1])
    assert 'think' not in env.get_template('_sx_panels.html').render(sx=no_think)
    assert 'studio_think' not in env.get_template('_sx_scripts.html').render(sx=no_think)

print('ok: %d Thinking lab chapters' % len(files))
