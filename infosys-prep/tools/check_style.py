#!/usr/bin/env python3
"""Check that pages stay easy to read: short paragraphs, small side sections, brute-force code present.

  python3 tools/check_style.py                 every problem and concept
  python3 tools/check_style.py two-sum kadane  some folders

Rules (the reader dislikes long paragraphs; main approach sections may be long, but in steps and tables):
  * no <p> (outside tables, formulas and callouts' titles) longer than 40 words, anywhere
  * side sections have a word budget (text outside code, tables and players):
      The question in simple words 230 (extra examples not counted), Understand it 160, Spot the pattern 90,
      Questions you might have 220, Traps to avoid 130, Other ways to solve it 140 per way;
      concepts: Real-life picture 90, Clue words 80, Common mistakes 90, Variations you will meet 110
  * problems: "Brute force first" contains <div data-brute></div> and brute.py + Brute.java exist
"""
import html, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUDGET = {'The question in simple words': 230, 'Understand it': 160, 'Spot the pattern': 90,
          'Questions you might have': 220, 'Traps to avoid': 130,
          'Real-life picture': 90, 'Clue words': 80, 'Common mistakes': 90, 'Variations you will meet': 110}
PER_WAY = 140
MAX_P = 40


def strip_examples(fragment):
    """Drop <div class="examples">...</div> (with its nested divs): extra worked examples are not counted."""
    while '<div class="examples">' in fragment:
        start = fragment.index('<div class="examples">')
        depth, i = 0, start
        while i < len(fragment):
            if fragment.startswith('<div', i):
                depth += 1
            elif fragment.startswith('</div>', i):
                depth -= 1
                if depth == 0:
                    fragment = fragment[:start] + ' ' + fragment[i + 6:]
                    break
            i += 1
        else:
            break
    return fragment


def words(fragment):
    fragment = strip_examples(fragment)
    t = re.sub(r'<(svg|table|pre|div class="formula"|div data-[a-z]+)[^>]*>.*?</\1>', ' ', fragment, flags=re.S)
    t = re.sub(r'<div data-[a-z-]+(="[^"]*")?></div>', ' ', t)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t))
    return len([w for w in t.split() if re.search(r'\w', w)])   # a lone "." left by a closing tag is not a word


def check(folder):
    kind = os.path.basename(os.path.dirname(folder))
    page = os.path.join(folder, 'writeup.html' if kind == 'problems' else 'concept.html')
    if not os.path.exists(page):
        return []
    s = open(page, encoding='utf-8').read()
    errs = []
    for sec in re.findall(r'<section class="part">(.*?)</section>', s, re.S):
        m = re.search(r'<h3>(.*?)</h3>', sec)
        title = html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip() if m else '?'
        body = sec[m.end():] if m else sec
        noblocks = re.sub(r'<(table|pre|svg)[^>]*>.*?</\1>', ' ', body, flags=re.S)
        for p in re.findall(r'<p[^>]*>(.*?)</p>', noblocks, re.S):
            n = len([w for w in html.unescape(re.sub(r'<[^>]+>', ' ', p)).split() if re.search(r'\w', w)])
            if n > MAX_P:
                errs.append(f'"{title}": a paragraph has {n} words (max {MAX_P}): "{html.unescape(re.sub(r"<[^>]+>", "", p)).strip()[:70]}..."')
        if title in BUDGET and words(body) > BUDGET[title]:
            errs.append(f'"{title}": {words(body)} words (budget {BUDGET[title]})')
        if title == 'Other ways to solve it':
            ways = max(1, len(re.findall(r'<b>Way \d', body)))
            if words(body) > PER_WAY * ways:
                errs.append(f'"{title}": {words(body)} words for {ways} way(s) (budget {PER_WAY} each)')
        if kind == 'problems' and title == 'The question in simple words':
            marks = re.findall(r'<mark class="clue" data-hint="([^"]*)">(.*?)</mark>', body, re.S)
            if not 2 <= len(marks) <= 4:
                errs.append(f'"{title}": {len(marks)} clue marks (want 2 to 4 <mark class="clue" data-hint="...">)')
            for hint, words_ in marks:
                if not hint.strip() or len(hint.split()) > 16:
                    errs.append(f'"{title}": clue "{words_[:30]}" needs a hint of 1 to 16 words')
            if re.search(r'<pre[^>]*>[^<]*<mark', body):
                errs.append(f'"{title}": no clue marks inside the sample')
        if kind == 'problems' and title.startswith('Brute force') and 'data-brute' not in body:
            errs.append('"Brute force first" has no <div data-brute></div>')
    if kind == 'problems':
        for fn in ('brute.py', 'Brute.java'):
            if not os.path.exists(os.path.join(folder, fn)):
                errs.append(f'missing {fn}')
    return errs


def main():
    names = sys.argv[1:]
    folders = []
    for kind in ('problems', 'concepts'):
        base = os.path.join(ROOT, 'src', kind)
        for n in sorted(os.listdir(base)):
            if os.path.isdir(os.path.join(base, n)) and (not names or n in names):
                folders.append(os.path.join(base, n))
    bad = 0
    for f in folders:
        errs = check(f)
        if errs:
            bad += 1
            print(f'[STYLE] {os.path.basename(f)}\n  ' + '\n  '.join(errs[:12]))
        else:
            print(f'[OK] {os.path.basename(f)}')
    print(f'\n{len(folders)} pages, {bad} need work')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
