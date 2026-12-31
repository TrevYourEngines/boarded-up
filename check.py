#!/usr/bin/env python3
"""Runs every check on index.html, four at a time (about 4 minutes). One line each, plus any line that reports trouble.
Pictures the tests take go to out/shots/.
Every page gets the same dice, so a failure comes back on the next run. SEED=2 python3 check.py jtest tries others.
What passed on this exact build is kept in out/passed.json, and tools/release.sh asks for all of it (--passed). A check run alone counts."""
import hashlib, json, os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS = os.path.join(HERE, 'out', 'shots')
os.makedirs(SHOTS, exist_ok=True)
JOBS = 'uitest dtest breach padtest itest ptest mtest ntest etest ctest btest jtest r3 sizes htest holdout stairs still fcheck bugsoak classicsoak pagestest offline help saves dangers upgrades second late ambience windows guns bowling lockon stalls start keys achievements bosslook labs pair mouse moving binds charge sights camp hud look people blood det'.split()
PASSED = os.path.join(HERE, 'out', 'passed.json')
# these two look for trouble nobody thought of, so they play something new each time. det brings its own dice
FREE = {'bugsoak', 'classicsoak', 'det'}

def stamp(name):
    """changes with the build, the check itself or what all checks share"""
    h = hashlib.sha256()
    for f in ['index.html', 'sw.js', 'manifest.webmanifest', 'check.py', 'tests/lib.js', 'tests/bot.js', 'tests/pairbot.js', f'tests/{name}.js']:
        with open(os.path.join(HERE, f), 'rb') as q: h.update(q.read() + b'|')
    return h.hexdigest()

def passed():
    try:
        with open(PASSED) as q: return json.load(q)
    except (OSError, ValueError): return {}

if sys.argv[1:] == ['--passed']:
    was = passed(); missing = [n for n in JOBS if was.get(n) != stamp(n)]
    if missing: print('not passed on this build: ' + ' '.join(missing))
    sys.exit(1 if missing else 0)
if len(sys.argv) > 1: JOBS = sys.argv[1:]

def run(name):
    t, mark = time.time(), stamp(name)
    env = {**os.environ, 'SEED': '' if name in FREE else os.environ.get('SEED', '1')}
    try:
        q = subprocess.run(['node', os.path.join(HERE, 'tests', name + '.js')], cwd=SHOTS, capture_output=True, text=True, timeout=150, env=env)
        out, code = q.stdout + q.stderr, q.returncode
    except subprocess.TimeoutExpired: out, code = 'TIMED OUT', -1
    bad = [l[:300] for l in out.split('\n') if re.search(r'BAD|\bbad [1-9]|"bad":[1-9]|[Ee]rrors? *\[ *[^\]\s]|Error:|TIMED', l)]
    print(f'{name:11} exit {code} {time.time() - t:4.0f}s ' + (' | '.join(bad) or 'clean'), flush=True)
    # an older build in GAME says nothing about this one
    return name, mark if code == 0 and not bad and mark == stamp(name) and not os.environ.get('GAME') else '', code == 0 and not bad

with ThreadPoolExecutor(4) as p: done = list(p.map(run, JOBS))
was = passed()
for name, mark, _ in done: was[name] = mark
with open(PASSED, 'w') as q: json.dump(was, q)
sys.exit(0 if all(ok for *_, ok in done) else 1)
