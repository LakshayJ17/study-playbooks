#!/usr/bin/env python3
"""Assemble the three playbooks into one website folder (../site) and optionally deploy it to Vercel.

  python3 site_tools/make_site.py            build ./site from the latest builds
  python3 site_tools/make_site.py --deploy   build, then `vercel deploy --prod` from ./site

Layout of the site:
  /             a calm home page linking the playbooks and downloads
  /infy/        Infy Coding Playbook      (infosys-prep/dist/infy-playbook-offline.html)
  /ai/          AI Engineering Playbook   (ai-engineering/dist/ai-playbook-offline.html)
  /fullstack/   Full Stack Playbook       (fullstack/dist/fullstack-playbook-offline.html), when built
  /downloads/   PDFs and zipped labs
"""
import os, shutil, subprocess, sys, zipfile

try:
    import pymupdf
except ImportError:
    sys.exit("Building the PDF downloads requires PyMuPDF. See the build instructions in README.md.")

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(BASE, 'site')

BOOKS = [
    {'slug': 'infy', 'name': 'Infy Coding Playbook', 'html': 'infosys-prep/dist/infy-playbook-offline.html',
     'blurb': 'The Infosys fresher coding round: exam pattern, 14 concepts with step-by-step players, and 45 solved problems in Python and Java (Scanner and BufferedReader), with other ways to solve each one.',
     'pdfs': [('Infy Coding Playbook (Java).pdf', 'Infy Coding Playbook/Infy Coding Playbook (Java).pdf'),
              ('Infy Coding Playbook (Python).pdf', 'Infy Coding Playbook/Infy Coding Playbook (Python).pdf')],
     'labs': None},
    {'slug': 'ai', 'name': 'AI Engineering Playbook', 'html': 'ai-engineering/dist/ai-playbook-offline.html',
     'blurb': 'From zero to AI engineer: the maths with small numbers, how LLMs work, prompts, tools, RAG, agents and evals. Free labs run on a model on your own laptop.',
     'pdfs': [('AI Engineering Playbook.pdf', 'AI Engineering Playbook/AI Engineering Playbook.pdf')],
     'labs': 'ai-engineering/labs'},
    {'slug': 'fullstack', 'name': 'Full Stack Playbook', 'html': 'fullstack/dist/fullstack-playbook-offline.html',
     'blurb': 'Full-stack development from the basics to the deep topics asked in experienced interviews: HTML, CSS, JavaScript, React, Java and Spring Boot, SQL, security and system design. Run code and SQL right in the page.',
     'pdfs': [('Full Stack Playbook.pdf', 'Full Stack Playbook/Full Stack Playbook.pdf')],
     'labs': 'fullstack/labs'},
]

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Study Playbooks</title>
<meta name="description" content="Free, calm study playbooks: the Infosys coding round, AI engineering and full-stack development.">
<style>
:root { --bg: #F7F6F2; --surface: #FDFCFA; --ink: #2B2E33; --muted: #646970; --line: #E2DFD7; --teal: #3A6591; --teal-soft: #E6EDF5;
  --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif; }
@media (prefers-color-scheme: dark) { :root { --bg: #1D2024; --surface: #23272C; --ink: #D4D7DB; --muted: #9DA3AB; --line: #363C43; --teal: #8EB0D5; --teal-soft: #2A3543; } }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); font-family: var(--font); font-size: 1.0625rem; line-height: 1.65; }
main { max-width: 760px; margin: 0 auto; padding: 48px 16px 80px; display: flex; flex-direction: column; gap: 36px; }
h1 { font-size: clamp(1.8rem, 4vw, 2.3rem); font-weight: 650; margin: 0; line-height: 1.25; }
h2 { font-size: 1.15rem; font-weight: 600; margin: 0; }
p { margin: 0; }
.lead { color: var(--muted); font-size: 1.08rem; margin-top: 10px; max-width: 62ch; }
.books { display: flex; flex-direction: column; gap: 14px; }
.book { display: block; background: var(--surface); border: 1px solid var(--line); border-radius: 10px; padding: 18px 20px; color: var(--ink); text-decoration: none; }
a.book:hover { border-color: var(--teal); }
.book h2 { color: var(--teal); }
.book p { color: var(--muted); margin-top: 6px; }
.book.soon { opacity: .6; }
.dl { display: flex; flex-direction: column; gap: 6px; padding-left: 1.2em; margin: 0; }
a { color: var(--teal); text-underline-offset: 3px; }
.muted { color: var(--muted); font-size: .95rem; }
section { display: flex; flex-direction: column; gap: 12px; }
</style>
</head>
<body>
<main>
  <header>
    <h1>Study Playbooks</h1>
    <p class="lead">Free, calm study guides that explain things slowly, with real numbers first. They work on a phone or a laptop. Your progress is saved in your own browser.</p>
  </header>
  <section class="books">
__BOOKS__
  </section>
  <section>
    <h2>AI helper (free)</h2>
    <p>Each playbook has an AI coach: describe your approach while the solution is hidden, and it tells you whether you are heading the right way without giving the answer away. It uses your own free Gemini or Groq key, which stays in your browser. Open any playbook, then its <b>AI helper</b> page, to set it up once.</p>
  </section>
  <section>
    <h2>Downloads</h2>
    <p class="muted">For reading offline, printing, or running the labs on a laptop.</p>
    <ul class="dl">
__DOWNLOADS__
    </ul>
    <p class="muted">Tip: on a phone, open a playbook once while online, then use the browser's "Add to Home screen" for quick access. To keep a playbook fully offline, save its page (on a laptop: right-click, "Save as").</p>
  </section>
</main>
</body>
</html>
"""


def write_pdf_download(source, destination):
    # Chrome emits each accessibility tag as a separate, uncompressed PDF object.
    # Object streams pack these records together without rasterizing the pages.
    with pymupdf.open(source) as document:
        document.save(destination, deflate=True, use_objstms=1, no_new_id=True)
    if os.path.getsize(destination) >= os.path.getsize(source):
        shutil.copyfile(source, destination)


def main():
    if os.path.isdir(SITE):
        for name in os.listdir(SITE):
            if name == '.vercel':
                continue   # keep the link to the Vercel project
            p = os.path.join(SITE, name)
            shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
    os.makedirs(os.path.join(SITE, 'downloads'), exist_ok=True)
    cards, downloads = [], []
    for b in BOOKS:
        src = os.path.join(BASE, b['html'])
        if os.path.exists(src):
            os.makedirs(os.path.join(SITE, b['slug']), exist_ok=True)
            shutil.copyfile(src, os.path.join(SITE, b['slug'], 'index.html'))
            cards.append(f'    <a class="book" href="/{b["slug"]}/"><h2>{b["name"]}</h2><p>{b["blurb"]}</p></a>')
        else:
            cards.append(f'    <div class="book soon"><h2>{b["name"]}</h2><p>{b["blurb"]}</p><p><b>Coming soon.</b></p></div>')
            continue
        for label, rel in b['pdfs']:
            p = os.path.join(BASE, rel)
            if os.path.exists(p):
                fn = label.replace(' ', '-').replace('(', '').replace(')', '')
                destination = os.path.join(SITE, 'downloads', fn)
                write_pdf_download(p, destination)
                downloads.append(f'      <li><a href="/downloads/{fn}">{label}</a> <span class="muted">({os.path.getsize(destination) / 1048576:.1f} MiB)</span></li>')
        if b['labs'] and os.path.isdir(os.path.join(BASE, b['labs'])):
            zname = f'{b["slug"]}-labs.zip'
            zpath = os.path.join(SITE, 'downloads', zname)
            root = os.path.join(BASE, b['labs'])
            with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
                for dp, dns, fns in os.walk(root):
                    dns[:] = [d for d in dns if d not in ('tests', '__pycache__', '.venv')]
                    for fn in fns:
                        if fn.endswith(('.pyc', '.class')) or fn in ('.DS_Store', '.env'):   # .env may hold a real key
                            continue
                        full = os.path.join(dp, fn)
                        z.write(full, os.path.join('labs', os.path.relpath(full, root)))
            downloads.append(f'      <li><a href="/downloads/{zname}">{b["name"]}: labs (zip)</a> <span class="muted">({os.path.getsize(zpath) / 1024:.0f} KB)</span></li>')
    html = PAGE.replace('__BOOKS__', '\n'.join(cards)).replace('__DOWNLOADS__', '\n'.join(downloads))
    with open(os.path.join(SITE, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)
    with open(os.path.join(SITE, 'vercel.json'), 'w') as f:
        f.write('{\n  "cleanUrls": true,\n  "headers": [\n    { "source": "/(.*)\\\\.html", "headers": [{ "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }] }\n  ]\n}\n')
    total = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(SITE) for f in fs if '.vercel' not in dp)
    print(f'site built: {len(cards)} playbooks, {len(downloads)} downloads, {total / 1048576:.1f} MB')
    if '--deploy' in sys.argv:
        r = subprocess.run(['vercel', 'deploy', '--prod', '--yes'], cwd=SITE, capture_output=True, text=True, timeout=900)
        print(r.stdout[-1500:])
        if r.returncode:
            print('DEPLOY FAILED:', r.stderr[-1500:])
            return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
