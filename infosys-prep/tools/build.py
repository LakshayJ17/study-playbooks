#!/usr/bin/env python3
"""Assemble src/ into dist/index.html (artifact page) and dist/infy-playbook-offline.html (open in any browser).

Usage: python3 tools/build.py
"""
import base64, hashlib, json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
DIST = os.path.join(ROOT, 'dist')
VENDOR = os.path.join(ROOT, 'tools', 'vendor')
DELIVER = os.path.join(os.path.dirname(ROOT), 'Infy Coding Playbook')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
FONT_LINK_RE = re.compile(r'<link rel="preconnect"[^>]*>\n|<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>\n')
HLJS_TAG = '<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>'
LANG_NAMES = {'python': 'Python', 'java': 'Java'}
TOPICS = {'complexity', 'hashing', 'prefix-sum', 'two-pointers', 'sliding-window', 'binary-search', 'sorting-greedy',
          'stack', 'recursion', 'dp', 'graphs', 'bits', 'math', 'linked-list', 'basics'}
PAGES = {'home', 'exam', 'method', 'patterns', 'problems', 'revisit', 'plan', 'mock', 'exam-day', 'sources', 'cheatsheet', 'revision', 'ai-helper', 'notes'}
warnings = []


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def load(kind, html_name):
    items, tracers = [], []
    base = os.path.join(SRC, kind)
    for name in sorted(os.listdir(base)):
        d = os.path.join(base, name)
        if not os.path.isdir(d):
            continue
        meta_p = os.path.join(d, 'meta.json')
        html_p = os.path.join(d, html_name)
        if not (os.path.exists(meta_p) and os.path.exists(html_p)):
            warnings.append(f'{kind}/{name}: missing meta.json or {html_name}; skipped')
            continue
        meta = json.loads(read(meta_p))
        if meta.get('id') != name:
            warnings.append(f'{kind}/{name}: meta id "{meta.get("id")}" differs from folder name; using folder name')
            meta['id'] = name
        for t in meta.get('topics', []):
            if t not in TOPICS:
                warnings.append(f'{kind}/{name}: unknown topic "{t}"')
        meta['html'] = read(html_p)
        code = {}
        for lang, fn in (('python', 'sol.py'), ('java', 'Main.java'), ('javasc', 'MainScanner.java')):  # C++ is tested but not shipped
            p = os.path.join(d, fn)
            if os.path.exists(p):
                code[lang] = read(p).rstrip() + '\n'
            else:
                warnings.append(f'{kind}/{name}: missing {fn}')
        alts = []   # other correct ways to solve it: alt1.py + Alt1.java, alt2.py + Alt2.java ...
        for k in range(1, 4):
            a = {}
            for lang, fn in (('python', f'alt{k}.py'), ('java', f'Alt{k}.java')):
                fp = os.path.join(d, fn)
                if os.path.exists(fp):
                    a[lang] = read(fp).rstrip() + '\n'
            if a:
                alts.append(a)
                if 'data-alt="%d"' % k not in meta['html']:
                    warnings.append(f'{kind}/{name}: alt{k} code exists but the page has no <div data-alt="{k}"></div>')
        for k in re.findall(r'data-alt="(\d)"', meta['html']):
            if int(k) > len(alts):
                warnings.append(f'{kind}/{name}: data-alt="{k}" but no alt{k}.py / Alt{k}.java')
        if alts:
            code['alts'] = alts
        brute = {}   # the brute-force version, shown in the "Brute force first" section
        for lang, fn in (('python', 'brute.py'), ('java', 'Brute.java')):
            fp = os.path.join(d, fn)
            if os.path.exists(fp):
                brute[lang] = read(fp).rstrip() + '\n'
        if brute:
            code['brute'] = brute
            if 'data-brute' not in meta['html']:
                warnings.append(f'{kind}/{name}: brute code exists but the page has no <div data-brute></div>')
        elif 'data-brute' in meta['html']:
            warnings.append(f'{kind}/{name}: page has data-brute but there is no brute.py / Brute.java')
        starter = {}   # "Try it yourself": input format + sample in a comment, input read for you, solve() left empty
        for lang, fn in (('python', 'starter.py'), ('java', 'Starter.java')):
            fp = os.path.join(d, fn)
            if os.path.exists(fp):
                starter[lang] = read(fp).rstrip() + '\n'
        if starter:
            code['starter'] = starter
        elif kind == 'problems':
            warnings.append(f'{kind}/{name}: no starter.py / Starter.java for "Try it yourself"')
        meta['code'] = code
        tpath = os.path.join(d, 'tests.txt')   # a few small tests, so the AI code check can trace the student's code
        if kind == 'problems' and os.path.exists(tpath):
            small = []
            for block in read(tpath).split('\n---\n'):
                if '\n===\n' in block:
                    inp, outp = block.split('\n===\n', 1)
                    if len(inp) + len(outp) < 400:
                        small.append([inp.strip('\n') + '\n', outp.strip()])
            meta['tests'] = small[:5]
        tp = os.path.join(d, 'tracer.js')
        if os.path.exists(tp):
            tracers.append(f'/* {kind}/{name} */\ntry {{\n{read(tp)}\n}} catch (e) {{ console.error("tracer {name}", e); }}\n')
        elif 'data-tracer' in meta['html']:
            warnings.append(f'{kind}/{name}: uses data-tracer but has no tracer.js')
        items.append(meta)
    return items, tracers


def check_links(label, html, problem_ids, concept_ids):
    for m in re.finditer(r'href="#([a-z0-9-]+)"', html):
        h = m.group(1)
        if h.startswith('problem-') and h[8:] not in problem_ids:
            warnings.append(f'{label}: link to missing problem "{h}"')
        elif h.startswith('concept-') and h[8:] not in concept_ids:
            warnings.append(f'{label}: link to missing concept "{h}"')
        elif not h.startswith(('problem-', 'concept-')) and h not in PAGES:
            warnings.append(f'{label}: link to unknown page "#{h}"')


def safe_script(s):
    return s.replace('</script', '<\\/script').replace('<!--', '<\\!--')


def offline_assets():
    css = read(os.path.join(VENDOR, 'fonts', 'latin.css'))
    merged, seen = [], {}
    for b in re.findall(r'@font-face\s*\{[^}]*\}', css):
        fn = re.search(r'url\(FILE:([^)]+)\)', b).group(1)
        with open(os.path.join(VENDOR, 'fonts', fn), 'rb') as f:
            data = f.read()
        fam = re.search(r"font-family: '([^']+)'", b).group(1)
        style = re.search(r'font-style: (\w+)', b).group(1)
        w = [int(x) for x in re.search(r'font-weight: ([^;]+);', b).group(1).split()]
        key = (fam, style, hashlib.sha1(data).hexdigest())
        if key in seen:  # same file served for two weights (variable font): merge into one range
            m = seen[key]
            m['w'] = [min(m['w'][0], w[0]), max(m['w'][1], w[-1])]
            continue
        m = {'fam': fam, 'style': style, 'w': [w[0], w[-1]], 'data': data,
             'range': re.search(r'unicode-range: ([^;]+);', b).group(1)}
        seen[key] = m
        merged.append(m)
    faces = []
    for m in merged:
        wt = f"{m['w'][0]} {m['w'][1]}" if m['w'][0] != m['w'][1] else str(m['w'][0])
        faces.append("@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:swap;"
                     "src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s;}"
                     % (m['fam'], m['style'], wt, base64.b64encode(m['data']).decode(), m['range']))
    return '<style>' + ''.join(faces) + '</style>', safe_script(read(os.path.join(VENDOR, 'highlight.min.js')).replace('<!--', '<\\x21--'))


def wrap_doc(body, theme=None):
    attr = f' data-theme="{theme}"' if theme else ''
    return ('<!doctype html>\n<html lang="en"' + attr + '>\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n</head>\n<body>\n'
            + body + '\n</body>\n</html>\n')


def main():
    concepts, ct = load('concepts', 'concept.html')
    problems, pt = load('problems', 'writeup.html')
    pids = {p['id'] for p in problems}
    cids = {c['id'] for c in concepts}
    for c in concepts:
        check_links('concept ' + c['id'], c['html'], pids, cids)
    for p in problems:
        check_links('problem ' + p['id'], p['html'], pids, cids)
        for k in ('title', 'difficulty', 'summary', 'source'):
            if not p.get(k):
                warnings.append(f'problem {p["id"]}: meta.{k} missing')
    tpl = read(os.path.join(SRC, 'template.html'))
    check_links('template', tpl, pids, cids)
    app = read(os.path.join(SRC, 'app.js'))
    for pid in re.findall(r"p: \[([^\]]*)\]", app):
        for x in re.findall(r"'([a-z0-9-]+)'", pid):
            if x not in pids:
                warnings.append(f'plan: problem "{x}" does not exist')

    data = json.dumps({'concepts': concepts, 'problems': problems}, ensure_ascii=False, separators=(',', ':'))
    data = data.replace('</', '<\\/').replace('<!--', '<\\!--')
    out = tpl
    out = out.replace('/*__TRACE_CORE__*/', safe_script(read(os.path.join(SRC, 'trace-core.js'))), 1)
    out = out.replace('/*__TRACERS__*/', safe_script('\n'.join(ct + pt)), 1)
    out = out.replace('/*__DATA__*/', data, 1)
    cheats = read(os.path.join(SRC, 'cheatsheet.js'))  # Python & Java snippets, tested by tools/test_cheatsheet.py
    coach = read(os.path.join(SRC, 'ai-coach.js'))  # shared with ai-engineering/src/ai-coach.js
    coach += '\n' + read(os.path.join(SRC, 'notes.js'))  # My notes box, shared by all three playbooks
    out = out.replace('/*__APP__*/', safe_script(cheats + '\n' + coach + '\n' + app), 1)

    os.makedirs(DIST, exist_ok=True)
    with open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(out)

    # fully self-contained copy: fonts and highlighter inlined, works with no internet
    _fonts_unused, hl = offline_assets()
    local = FONT_LINK_RE.sub('', out)
    assert HLJS_TAG in local, 'highlight.js tag not found in template'
    local = local.replace(HLJS_TAG, '<script>' + hl + '</script>', 1)
    # web fonts are no longer used: the page uses each reader's system font (calmer, smaller file)
    if 'fonts.googleapis.com' in local:
        warnings.append('offline build still references Google Fonts')
    offline = wrap_doc(local)
    with open(os.path.join(DIST, 'infy-playbook-offline.html'), 'w', encoding='utf-8') as f:
        f.write(offline)
    for lang in LANG_NAMES:
        with open(os.path.join(DIST, f'print-{lang}.html'), 'w', encoding='utf-8') as f:
            f.write(wrap_doc('<script>window.PRINT_MODE = {lang: "' + lang + '"};</script>\n' + local, theme='light'))

    if '--deliver' in sys.argv:
        os.makedirs(DELIVER, exist_ok=True)
        shutil.copyfile(os.path.join(DIST, 'infy-playbook-offline.html'), os.path.join(DELIVER, 'Infy Coding Playbook.html'))
        shutil.copyfile(os.path.join(ROOT, 'docs', 'README.md'), os.path.join(DELIVER, 'README.md'))  # how-to-use guide for readers
        import readme_pdf  # same folder as this script
        if readme_pdf.make_pdf(os.path.join(ROOT, 'docs', 'README.md'), os.path.join(DELIVER, 'README.pdf'), DIST):
            print('README PDF: ok')
        else:
            warnings.append('README.pdf was not created')
        for lang, name in LANG_NAMES.items():
            pdf = os.path.join(DELIVER, f'Infy Coding Playbook ({name}).pdf')
            src = 'file://' + os.path.join(DIST, f'print-{lang}.html')
            r = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer',
                                '--user-data-dir=' + os.path.join(DIST, '.chrome-profile'), '--virtual-time-budget=20000',
                                '--print-to-pdf=' + pdf, src], capture_output=True, text=True, timeout=300)
            if not os.path.exists(pdf):
                warnings.append(f'PDF for {name} was not created: {r.stderr[-400:]}')
            else:
                print(f'PDF {name}: {os.path.getsize(pdf) / 1024 / 1024:.1f} MB')
        print('Delivered to', DELIVER)

    size = len(out.encode('utf-8'))
    print(f'Built dist/index.html: {len(concepts)} concepts, {len(problems)} problems, {len(ct) + len(pt)} tracers, {size / 1024:.0f} KB')
    for w in warnings:
        print('WARN', w)
    return 0


if __name__ == '__main__':
    sys.exit(main())
