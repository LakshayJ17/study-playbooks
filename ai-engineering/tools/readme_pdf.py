#!/usr/bin/env python3
"""Turn docs/README.md into a calm, printable HTML page and a PDF (via headless Chrome).

Handles only the Markdown that README.md uses: # and ## headings, a line that is only
**bold** (a small heading), paragraphs, "- " bullets, "1. " numbered lists with nested
"- " bullets and continuation lines, indented code blocks, and inline **bold** / `code`.

Usage: python3 tools/readme_pdf.py [out.pdf]     (build.py --deliver calls make_pdf)
"""
import html, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

CSS = """
@page { size: A4; margin: 18mm 17mm 18mm; }
* { box-sizing: border-box; }
body { margin: 0; background: #FFFFFF; color: #2B2E33; font-size: 11pt; line-height: 1.6;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h1 { font-size: 22pt; font-weight: 650; color: #3A6591; margin: 0 0 6pt; line-height: 1.25; }
h2 { font-size: 14pt; font-weight: 600; margin: 20pt 0 6pt; padding-top: 10pt; border-top: 1px solid #E2DFD7; break-after: avoid; }
h3 { font-size: 11.5pt; font-weight: 600; margin: 12pt 0 4pt; break-after: avoid; }
p { margin: 0 0 7pt; }
ul, ol { margin: 0 0 8pt; padding-left: 18pt; }
li { margin: 0 0 4pt; break-inside: avoid; }
li > ul { margin: 4pt 0 2pt; }
li p { margin: 4pt 0 0; }
code { font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace; font-size: 9.5pt;
  background: #F2F0EA; padding: 1pt 4pt; border-radius: 3pt; }
pre { background: #F2F0EA; border: 1px solid #E2DFD7; border-radius: 6pt; padding: 7pt 10pt; margin: 4pt 0 8pt;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace; font-size: 9.5pt; line-height: 1.5;
  white-space: pre-wrap; break-inside: avoid; }
pre code { background: none; padding: 0; }
b { font-weight: 600; }
.intro { color: #555A61; }
.foot { margin-top: 18pt; font-size: 9pt; color: #767B83; }
"""


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', s)
    return s


def indent(line):
    return len(line) - len(line.lstrip(' '))


def convert(md):
    blocks, cur = [], []
    for line in md.split('\n'):
        if line.strip():
            cur.append(line.rstrip())
        elif cur:
            blocks.append(cur); cur = []
    if cur:
        blocks.append(cur)

    out = []
    last_list = None  # ('ol'|'ul', items) where each item is a list of html parts; open until a top-level block

    def close_list():
        nonlocal last_list
        if last_list:
            kind, items = last_list
            out.append(f'<{kind}>' + ''.join('<li>' + ''.join(it) + '</li>' for it in items) + f'</{kind}>')
            last_list = None

    first_para = True
    for b in blocks:
        first = b[0]
        ind = indent(first)
        if first.startswith('# '):
            close_list(); out.append('<h1>' + inline(first[2:]) + '</h1>'); continue
        if first.startswith('## '):
            close_list(); out.append('<h2>' + inline(first[3:]) + '</h2>'); continue
        if ind >= 4 and all(indent(l) >= 4 for l in b):
            code = '\n'.join(l[ind:] if len(l) >= ind else l.strip() for l in b)
            pre = '<pre><code>' + html.escape(code, quote=False) + '</code></pre>'
            if last_list and ind > 4:
                last_list[1][-1].append(pre)
            else:
                close_list(); out.append(pre)
            continue
        if last_list and 1 <= ind < 4:  # a paragraph that belongs to the last list item
            last_list[1][-1].append('<p>' + inline(' '.join(l.strip() for l in b)) + '</p>')
            continue
        if re.match(r'\d+\. ', first) or first.startswith('- '):
            close_list()
            kind = 'ol' if re.match(r'\d+\. ', first) else 'ul'
            items, nested = [], None
            for l in b:
                li = indent(l)
                body = l.strip()
                if li == 0 and (re.match(r'\d+\. ', body) or body.startswith('- ')):
                    if nested is not None:
                        items[-1].append('<ul>' + ''.join('<li>' + x + '</li>' for x in nested) + '</ul>'); nested = None
                    items.append([inline(re.sub(r'^(\d+\. |- )', '', body))])
                elif body.startswith('- ') and li > 0:
                    nested = nested or []
                    nested.append(inline(body[2:]))
                elif nested is not None:
                    nested[-1] += ' ' + inline(body)
                else:
                    items[-1][-1] += ' ' + inline(body)
            if nested is not None:
                items[-1].append('<ul>' + ''.join('<li>' + x + '</li>' for x in nested) + '</ul>')
            last_list = (kind, items)
            continue
        close_list()
        text = ' '.join(l.strip() for l in b)
        if re.fullmatch(r'\*\*[^*]+\*\*', text):
            out.append('<h3>' + inline(text[2:-2]) + '</h3>')
        else:
            cls = ' class="intro"' if first_para else ''
            out.append(f'<p{cls}>' + inline(text) + '</p>')
            first_para = False
    close_list()
    return '\n'.join(out)


def make_pdf(md_path, pdf_path, work_dir):
    # Chrome resolves relative paths from its own working directory, so pass absolute ones
    pdf_path, work_dir = os.path.abspath(pdf_path), os.path.abspath(work_dir)
    with open(md_path, encoding='utf-8') as f:
        body = convert(f.read())
    page = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AI Engineering Playbook: how to use it</title>'
            f'<style>{CSS}</style></head><body>{body}'
            '<p class="foot">This guide is also in the folder as README.md.</p></body></html>')
    os.makedirs(work_dir, exist_ok=True)
    html_path = os.path.join(work_dir, 'readme-print.html')
    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(page)
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer',
                    '--user-data-dir=' + os.path.join(work_dir, '.chrome-readme'), '--virtual-time-budget=3000',
                    '--print-to-pdf=' + pdf_path, 'file://' + html_path], capture_output=True, text=True, timeout=120)
    return os.path.exists(pdf_path)


if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist', 'README.pdf')
    ok = make_pdf(os.path.join(ROOT, 'docs', 'README.md'), out, os.path.join(ROOT, 'dist'))
    print('README PDF:', out if ok else 'FAILED')
