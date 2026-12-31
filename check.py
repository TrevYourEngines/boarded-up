#!/usr/bin/env python3
"""Runs every check on index.html, four at a time (about 2 minutes). One line each, plus any line that reports trouble.
Pictures the tests take go to out/shots/."""
import os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS = os.path.join(HERE, 'out', 'shots')
os.makedirs(SHOTS, exist_ok=True)
JOBS = 'uitest dtest breach padtest itest ptest mtest ntest etest ctest btest jtest r3 sizes htest holdout stairs still fcheck bugsoak classicsoak pagestest offline help saves dangers upgrades second late ambience windows guns bowling lockon stalls start keys achievements bosslook labs pair mouse moving binds charge sights camp hud look'.split()
if os.path.isdir(os.path.join(os.environ.get('ARCADE', '/home/user/arcade'), 'games')): JOBS += ['det', 'copytest']  # these compare with Model Arcade
if len(sys.argv) > 1: JOBS = sys.argv[1:]

def run(name):
    t = time.time()
    try:
        q = subprocess.run(['node', os.path.join(HERE, 'tests', name + '.js')], cwd=SHOTS, capture_output=True, text=True, timeout=150)
        out, code = q.stdout + q.stderr, q.returncode
    except subprocess.TimeoutExpired: out, code = 'TIMED OUT', -1
    bad = [l[:300] for l in out.split('\n') if re.search(r'BAD|\bbad [1-9]|"bad":[1-9]|[Ee]rrors? *\[ *[^\]\s]|Error:|TIMED', l)]
    print(f'{name:11} exit {code} {time.time() - t:4.0f}s ' + (' | '.join(bad) or 'clean'), flush=True)
    return code == 0 and not bad

with ThreadPoolExecutor(4) as p: sys.exit(0 if all(list(p.map(run, JOBS))) else 1)
