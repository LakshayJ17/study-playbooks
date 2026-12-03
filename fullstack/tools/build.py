#!/usr/bin/env python3
"""Assemble src/ and labs/ into one self-contained website and a printable PDF.

Usage:
  python3 tools/build.py            build dist/ (website + print page)
  python3 tools/build.py --check    only validate the content, write nothing
  python3 tools/build.py --deliver  build, then copy the website, PDF, labs and README
                                    into "../Full Stack Playbook/"
"""
import base64, json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
LABS = os.path.join(ROOT, 'labs')
DIST = os.path.join(ROOT, 'dist')
VENDOR = os.path.join(ROOT, 'tools', 'vendor')
DELIVER = os.path.join(os.path.dirname(ROOT), 'Full Stack Playbook')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
HLJS_TAG = '<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>'
PARTS = ['start', 'frontend', 'backend', 'data', 'ship', 'firstlook', 'senior']
PAGES = {'home', 'roadmap', 'setup', 'labs', 'glossary', 'revision', 'interview', 'sources', 'ai-helper', 'notes'}
LESSON_KEYS = ('id', 'title', 'part', 'order', 'minutes', 'short', 'labs', 'revise', 'quiz')
LAB_RE = re.compile(r'\d\d_[a-z0-9_]+\.(js|java|py)$')
LAB_LANG = {'js': 'javascript', 'java': 'java', 'py': 'python'}
warnings = []


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def load_lessons():
    items, tracers = [], []
    base = os.path.join(SRC, 'lessons')
    for name in sorted(os.listdir(base)):
        d = os.path.join(base, name)
        if not os.path.isdir(d):
            continue
        meta_p, html_p = os.path.join(d, 'meta.json'), os.path.join(d, 'lesson.html')
        if not (os.path.exists(meta_p) and os.path.exists(html_p)):
            warnings.append(f'lessons/{name}: missing meta.json or lesson.html; skipped')
            continue
        try:
            meta = json.loads(read(meta_p))
        except json.JSONDecodeError as e:
            warnings.append(f'lessons/{name}: meta.json is not valid JSON ({e}); skipped')
            continue
        if meta.get('id') != name:
            warnings.append(f'lessons/{name}: meta id "{meta.get("id")}" differs from folder name; using folder name')
            meta['id'] = name
        for k in LESSON_KEYS:
            if k not in meta:
                warnings.append(f'lesson {name}: meta.{k} missing')
        if meta.get('part') not in PARTS:
            warnings.append(f'lesson {name}: part "{meta.get("part")}" is not one of {PARTS}')
        rv = meta.get('revise') or {}
        if not (isinstance(rv, dict) and rv.get('idea') and rv.get('remember')):
            warnings.append(f'lesson {name}: revise needs "idea" and "remember"')
        quiz = meta.get('quiz') or []
        if not (isinstance(quiz, list) and 3 <= len(quiz) <= 10 and all(isinstance(q, dict) and q.get('q') and q.get('a') for q in quiz)):
            warnings.append(f'lesson {name}: quiz should be 3 to 10 items of {{"q", "a"}}')
        meta['html'] = read(html_p)
        tp = os.path.join(d, 'tracer.js')
        if os.path.exists(tp):
            tracers.append(f'/* lessons/{name} */\ntry {{\n{read(tp)}\n}} catch (e) {{ console.error("tracer {name}", e); }}\n')
        items.append(meta)
    return items, tracers


LAB_HEAD = re.compile(r'^/\*\s*Lab (\d\d) · (.+?)\n(.*?)\*/', re.S)


def load_labs():
    labs = []
    if not os.path.isdir(LABS):
        return labs
    for fn in sorted(os.listdir(LABS)):
        m0 = LAB_RE.fullmatch(fn)
        if not m0:
            continue
        code = read(os.path.join(LABS, fn))
        head = code
        if fn.endswith('.py'):   # a Python lab starts with "# Lab NN · Title" and more "#" lines; read them like a /* */ header
            hm = re.match(r'((?:#.*\n)+)', code)
            head = '/* ' + re.sub(r'^# ?', '', hm.group(1), flags=re.M) + '*/' if hm else code
        m = LAB_HEAD.match(head)
        stem = fn.rsplit('.', 1)[0]
        if not m:
            warnings.append(f'labs/{fn}: header comment must start with /* Lab NN · Title')
            continue
        if m.group(1) != fn[:2]:
            warnings.append(f'labs/{fn}: header number {m.group(1)} differs from file name')
        body = m.group(3)
        field = lambda k: (re.search(rf'^\s*\*?\s*{k}:\s*(.+(?:\n\s*\*?\s{{2,}}[^\n:]+)*)', body, re.M) or [None, ''])[1]
        shows, run, needs = (' '.join(field(k).replace('*', ' ').split()) for k in ('What it shows', 'Run it', 'Needs'))
        for k, v in (('What it shows', shows), ('Run it', run), ('Needs', needs)):
            if not v:
                warnings.append(f'labs/{fn}: header is missing "{k}:"')
        if shows:
            shows = shows[0].upper() + shows[1:]
            shows = shows if shows.endswith('.') else shows + '.'
        lines = code.count('\n') + 1
        if lines > 190:
            warnings.append(f'labs/{fn}: {lines} lines; keep labs under 190 so a beginner can read them')
        labs.append({'id': stem, 'num': fn[:2], 'title': m.group(2).strip(), 'shows': shows, 'run': run,
                     'needs': needs, 'lang': LAB_LANG[m0.group(1)], 'code': code.rstrip() + '\n', 'file': fn})
    return labs


def check_links(label, html, ids):
    html = re.sub(r'<textarea data-(?:play|sql)[^>]*>.*?</textarea>', '', html, flags=re.S)   # playground code is not page content
    for m in re.finditer(r'href="#([a-z0-9_-]+)"', html):
        h = m.group(1)
        if h.startswith('lesson-'):
            if h[7:] not in ids['lessons']:
                warnings.append(f'{label}: link to missing lesson "{h}"')
        elif h.startswith('lab-'):
            if h[4:] not in ids['labs']:
                warnings.append(f'{label}: link to missing lab "{h}"')
        elif h not in PAGES:
            warnings.append(f'{label}: link to unknown page "#{h}"')
    for m in re.finditer(r'data-lab="([a-z0-9_]+)"', html):
        if m.group(1) not in ids['labs']:
            warnings.append(f'{label}: data-lab "{m.group(1)}" has no lab file')
    for m in re.finditer(r'data-tracer="([^"$]+)"', html):
        if m.group(1) not in ids['tracers']:
            warnings.append(f'{label}: data-tracer "{m.group(1)}" has no tracer.js registering it')
    for m in re.finditer(r'data-play="([^"]*)"', html):
        if m.group(1) not in ('html', 'js'):
            warnings.append(f'{label}: data-play must be "html" or "js", not "{m.group(1)}"')
    if label.startswith('lesson'):
        outside = re.sub(r'<textarea data-(?:play|sql)[^>]*>.*?</textarea>', '', html, flags=re.S)   # playground code may use anything
        for bad in ('<h1', '<h2', 'style="', '<script', 'onclick='):
            if bad in outside:
                warnings.append(f'{label}: do not use {bad} inside a lesson (the page adds headings and styles)')


def safe_script(s):
    return s.replace('</script', '<\\/script').replace('<!--', '<\\!--')


def wrap_doc(body, theme=None):
    attr = f' data-theme="{theme}"' if theme else ''
    return ('<!doctype html>\n<html lang="en"' + attr + '>\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n</head>\n<body>\n'
            + body + '\n</body>\n</html>\n')


def main():
    check_only = '--check' in sys.argv
    lessons, tracers = load_lessons()
    labs = load_labs()
    data = {}
    for name in ('glossary', 'interview', 'roadmap'):
        p = os.path.join(SRC, 'data', name + '.json')
        if os.path.exists(p):
            try:
                data[name] = json.loads(read(p))
            except json.JSONDecodeError as e:
                warnings.append(f'data/{name}.json is not valid JSON: {e}')
                data[name] = []
        else:
            warnings.append(f'data/{name}.json is missing')
            data[name] = []
    seed_p = os.path.join(SRC, 'data', 'sql-seed.sql')
    data['sqlSeed'] = read(seed_p) if os.path.exists(seed_p) else ''
    tracer_ids = set(re.findall(r"TRACE\.register\('([^']+)'", '\n'.join(tracers)))
    ids = {'lessons': {l['id'] for l in lessons}, 'labs': {l['id'] for l in labs}, 'tracers': tracer_ids}

    orders = {}
    for l in lessons:
        check_links('lesson ' + l['id'], l['html'], ids)
        for q in l.get('quiz') or []:
            check_links('lesson ' + l['id'] + ' quiz', str(q.get('a', '')), ids)
        for lab in l.get('labs') or []:
            if lab not in ids['labs']:
                warnings.append(f'lesson {l["id"]}: meta.labs names missing lab "{lab}"')
        if l.get('order') in orders:
            warnings.append(f'lesson {l["id"]}: order {l["order"]} is also used by {orders[l["order"]]}')
        orders[l.get('order')] = l['id']
        if 'data-sql' in l['html'] and not data['sqlSeed']:
            warnings.append(f'lesson {l["id"]}: uses data-sql but src/data/sql-seed.sql is missing')
    used = {lab for l in lessons for lab in (l.get('labs') or [])}
    for lab in labs:
        lab['lessons'] = [l['id'] for l in sorted(lessons, key=lambda x: x.get('order', 0)) if lab['id'] in (l.get('labs') or [])]
        if lab['id'] not in used:
            warnings.append(f'lab {lab["id"]}: no lesson lists it in meta.labs')
    for g in data['glossary']:
        if not (g.get('term') and g.get('def')):
            warnings.append(f'glossary: entry needs "term" and "def": {str(g)[:60]}')
        if g.get('see') and g['see'] not in ids['lessons']:
            warnings.append(f'glossary "{g.get("term")}": see "{g["see"]}" is not a lesson id')
        check_links('glossary ' + str(g.get('term')), str(g.get('def', '')), ids)
    for q in data['interview']:
        if not (q.get('q') and q.get('a') and q.get('topic') and q.get('level') in ('fresher', 'experienced')):
            warnings.append(f'interview: entry needs "level" (fresher|experienced), "topic", "q" and "a": {str(q)[:60]}')
        check_links('interview', str(q.get('a', '')), ids)
    for track in data['roadmap'] if isinstance(data['roadmap'], list) else []:
        for wk in track.get('weeks', []):
            for day in wk.get('days', []):
                check_links(f'roadmap {track.get("id")} day {day.get("day")}', ' '.join(day.get('do', [])), ids)

    pages = {}
    pdir = os.path.join(SRC, 'pages')
    for fn in sorted(os.listdir(pdir)):
        if fn.endswith('.html'):
            pages[fn[:-5]] = read(os.path.join(pdir, fn))
            check_links('page ' + fn, pages[fn[:-5]], ids)
    tpl = read(os.path.join(SRC, 'template.html'))
    app = read(os.path.join(SRC, 'app.js'))
    check_links('app.js', app, ids)

    n_play = sum(l['html'].count('<textarea data-play=') for l in lessons)
    n_sql = sum(l['html'].count('<textarea data-sql') for l in lessons)
    for l in lessons:
        if re.search(r'<pre data-(play|sql)', l['html']):
            warnings.append(f'lesson {l["id"]}: playgrounds must be <textarea data-play=...> or <textarea data-sql>, not <pre>')
    print(f'{len(lessons)} lessons, {len(labs)} labs, {len(tracer_ids)} tracers, {n_play} code playgrounds, {n_sql} SQL playgrounds, '
          f'{len(data["glossary"])} glossary terms, {len(data["interview"])} interview questions')
    if check_only:
        for w in warnings:
            print('WARN', w)
        return 1 if warnings else 0

    payload = json.dumps({'lessons': lessons, 'labs': labs, **data}, ensure_ascii=False, separators=(',', ':'))
    payload = payload.replace('</', '<\\/').replace('<!--', '<\\!--')
    page_tpls = '\n'.join(f'<template id="tpl-{k}">\n{v}\n</template>' for k, v in pages.items())
    sqljs = safe_script(read(os.path.join(VENDOR, 'sql-wasm.js')))
    with open(os.path.join(VENDOR, 'sql-wasm.wasm'), 'rb') as f:
        wasm_b64 = base64.b64encode(f.read()).decode()
    out = tpl.replace('<!--__PAGES__-->', page_tpls, 1)
    out = out.replace('/*__TRACE_CORE__*/', safe_script(read(os.path.join(SRC, 'trace-core.js'))), 1)
    out = out.replace('/*__TRACERS__*/', safe_script('\n'.join(tracers)), 1)
    out = out.replace('/*__SQLJS__*/', sqljs + '\nwindow.SQL_WASM_B64 = "' + wasm_b64 + '";', 1)
    out = out.replace('/*__DATA__*/', payload, 1)
    coach = read(os.path.join(SRC, 'ai-coach.js'))  # shared with ai-engineering/src/ai-coach.js
    coach += '\n' + read(os.path.join(SRC, 'notes.js'))  # My notes box, shared by all three playbooks
    out = out.replace('/*__APP__*/', safe_script(coach + '\n' + app), 1)

    os.makedirs(DIST, exist_ok=True)
    with open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(out)
    assert HLJS_TAG in out, 'highlight.js tag not found in template'
    hl = safe_script(read(os.path.join(VENDOR, 'highlight.min.js')).replace('<!--', '<\\x21--'))  # '<!--' inside a <script> is unsafe, but '<\!--' breaks highlight.js's HTML grammar; '\x21' is '!' in strings and regexes alike
    local = out.replace(HLJS_TAG, '<script>' + hl + '</script>', 1)  # works with no internet
    with open(os.path.join(DIST, 'fullstack-playbook-offline.html'), 'w', encoding='utf-8') as f:
        f.write(wrap_doc(local))
    with open(os.path.join(DIST, 'print.html'), 'w', encoding='utf-8') as f:
        f.write(wrap_doc('<script>window.PRINT_MODE = true;</script>\n' + local, theme='light'))

    if '--deliver' in sys.argv:
        os.makedirs(DELIVER, exist_ok=True)
        shutil.copyfile(os.path.join(DIST, 'fullstack-playbook-offline.html'), os.path.join(DELIVER, 'Full Stack Playbook.html'))
        dl = os.path.join(DELIVER, 'labs')
        if os.path.isdir(dl):
            shutil.rmtree(dl)
        if os.path.isdir(LABS):
            shutil.copytree(LABS, dl, ignore=shutil.ignore_patterns('tests', '__pycache__', 'node_modules', '*.class', '.DS_Store'))
        shutil.copyfile(os.path.join(ROOT, 'docs', 'README.md'), os.path.join(DELIVER, 'README.md'))
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import readme_pdf
        if readme_pdf.make_pdf(os.path.join(ROOT, 'docs', 'README.md'), os.path.join(DELIVER, 'README.pdf'), DIST):
            print('README PDF: ok')
        else:
            warnings.append('README.pdf was not created')
        pdf = os.path.join(DELIVER, 'Full Stack Playbook.pdf')
        if os.path.exists(pdf):
            os.remove(pdf)
        r = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer',
                            '--user-data-dir=' + os.path.join(DIST, '.chrome-profile'), '--virtual-time-budget=30000',
                            '--print-to-pdf=' + pdf, 'file://' + os.path.join(DIST, 'print.html')],
                           capture_output=True, text=True, timeout=400)
        if os.path.exists(pdf):
            print(f'PDF: {os.path.getsize(pdf) / 1024 / 1024:.1f} MB')
        else:
            warnings.append('PDF was not created: ' + r.stderr[-400:])
        print('Delivered to', DELIVER)

    print(f'Built dist/index.html: {len(out.encode("utf-8")) / 1024:.0f} KB')
    for w in warnings:
        print('WARN', w)
    return 0


if __name__ == '__main__':
    sys.exit(main())
