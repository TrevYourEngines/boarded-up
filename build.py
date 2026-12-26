#!/usr/bin/env python3
"""Builds Boarded Up from src/ and data/.

  python3 build.py              writes index.html, the game people play on the website, and sw.js, which keeps it for offline play
  python3 build.py --readable   the same with full names and line breaks, to get real line numbers in an error

The src/*.js files are joined in name order into one script, so they share one scope, and a const must come
before the file that uses it while the page loads. page.html is the page around them. @@name@@ is replaced
by that file from data/, or by a value below.

Two copies are made. index.html is for the website. out/arcade.html is the same game without the website's own
tags and links, because Model Arcade and note apps run it as one file with nothing around it."""
import glob, hashlib, os, re, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ARCADE = os.environ.get('ARCADE', '/home/user/arcade')
SITE = 'https://trevyourengines.github.io/boarded-up/'
ISSUES = 'https://github.com/TrevYourEngines/boarded-up/issues/new'
ABOUT = 'A top-down pixel art zombie survival game. Board the windows, buy guns and see how many rounds you last.'
TERSER = 'terser@5'

def read(path):
    with open(os.path.join(HERE, path), encoding='utf-8', newline='') as f: return f.read()

def write(path, text):
    with open(os.path.join(HERE, path), 'w', encoding='utf-8', newline='') as f: f.write(text)

# the newest entry in the changelog is the version
version = re.search(r'^## (\d+\.\d+\.\d+)', read('CHANGELOG.md'), re.M)[1]
SITE_HEAD = f'''<meta name="description" content="{ABOUT}">
<meta name="theme-color" content="#14161f">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png?{version}">
<link rel="manifest" href="manifest.webmanifest">
<link rel="canonical" href="{SITE}">
<meta property="og:type" content="website">
<meta property="og:title" content="Boarded Up">
<meta property="og:description" content="{ABOUT}">
<meta property="og:url" content="{SITE}">
<meta property="og:image" content="{SITE}preview.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A survivor with a shotgun stands in front of a boarded-up hotel at night, with zombies on both sides">
<meta name="twitter:card" content="summary_large_image">'''
# nothing in the arcade copy may point at the web, so it has no link to report a problem
KINDS = {'index.html': (SITE_HEAD, {'version': version, 'issues': ISSUES}),
         'out/arcade.html': (read('src/arcade-head.html').strip(), {'version': version, 'issues': ''})}

source = ''.join(read(p) for p in sorted(glob.glob(os.path.join(HERE, 'src', '*.js'))))
for name in os.listdir(os.path.join(HERE, 'data')):
    assert source.count(f'@@{name}@@') == 1, f'{name} should be used exactly once'
    source = source.replace(f'@@{name}@@', read('data/' + name).rstrip('\n'))
css = read('src/style.css')
readable = '--readable' in sys.argv
if not readable:
    css = re.sub(r'\s*\n\s*', '', re.sub(r'/\*.*?\*/', '', css, flags=re.S))
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)

for path, (head, values) in KINDS.items():
    js = source
    for k, v in values.items():
        assert js.count(f'@@{k}@@') == 1, f'{k} should be used exactly once'
        js = js.replace(f'@@{k}@@', v)
    if not readable:
        # single quotes, because Copy game code in Model Arcade has to write each double quote as six characters
        # names at the top level stay as they are, so a stack trace still says which function failed
        small = subprocess.run(['npx', '--yes', TERSER, '--compress', 'passes=2', '--mangle', '--format', 'quote_style=1'], input=js, capture_output=True, text=True)
        if small.returncode: sys.exit(small.stderr)
        js = small.stdout.strip()
    page = read('src/page.html').replace('@@head@@', head).replace('@@style.css@@', css).replace('@@game.js@@', js)
    left = re.findall(r'@@[\w.]+@@', page)
    assert not left, left
    assert '```' not in page, 'Copy game code puts the game in a ``` fence, so it can hold no ``` itself'
    write(path, page)
    print(f'{path} {version}: {len(page.encode()):,} bytes')
# the hash ties the offline worker to this exact page, so a changed page always reaches people who saved the last one
write('sw.js', read('src/site/sw.js').replace('@@hash@@', hashlib.sha256(read('index.html').encode()).hexdigest()))
if os.path.isdir(os.path.join(ARCADE, 'games')):
    shutil.copyfile(os.path.join(HERE, 'out/arcade.html'), os.path.join(ARCADE, 'games/zombies-2.html'))
    print('copied to', ARCADE)
