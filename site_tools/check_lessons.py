#!/usr/bin/env python3
"""Check that AI and Full Stack lessons stay easy to read.

  python3 site_tools/check_lessons.py ai                   every AI lesson
  python3 site_tools/check_lessons.py fullstack rag hooks  some lessons

Rules (the reader studies on a phone, dislikes long paragraphs, and wants examples, real-life
scenarios and Hinglish help):
  * no <p> longer than 40 words (code, tables, formulas and diagrams are not counted)
  * a "Real-life scenario" section and a "More examples" section (with at least 2 examples)
  * 2 to 4 Hinglish notes (<div class="desi"><b>Hinglish mein</b> ...</div>), each at most
    50 words, written in Roman letters (no Devanagari)
  * side sections stay small: Real-life picture 100 words, Common mistakes 110,
    Where AI engineers use this / Where you will use this 100, Interview angle 150 (220 for the
    experienced track)
"""
import html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECTS = {'ai': 'ai-engineering', 'fullstack': 'fullstack'}
BUDGET = {'Real-life picture': 100, 'Common mistakes': 110, 'Where AI engineers use this': 100,
          'Where you will use this': 100, 'Interview angle': 150}
MAX_P = 40
BLOCKS = r'<(table|pre|svg|textarea|div class="formula")[^>]*>.*?</\1>'


def strip_blocks(s):
    s = re.sub(r'<(table|pre|svg|textarea)[^>]*>.*?</\1>', ' ', s, flags=re.S)
    return re.sub(r'<div class="formula">.*?</div>', ' ', s, flags=re.S)


def words(s):
    t = strip_blocks(s)
    t = re.sub(r'<div data-[a-z-]+(="[^"]*")?></div>', ' ', t)
    return len(html.unescape(re.sub(r'<[^>]+>', ' ', t)).split())


def check(folder):
    page = os.path.join(folder, 'lesson.html')
    s = open(page, encoding='utf-8').read()
    meta = json.load(open(os.path.join(folder, 'meta.json'), encoding='utf-8'))
    senior = meta.get('part') == 'senior'
    errs, titles = [], []
    for sec in re.findall(r'<section class="part">(.*?)</section>', s, re.S):
        m = re.search(r'<h3>(.*?)</h3>', sec)
        title = html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip() if m else '?'
        titles.append(title)
        body = sec[m.end():] if m else sec
        for p in re.findall(r'<p[^>]*>(.*?)</p>', strip_blocks(body), re.S):
            n = len(html.unescape(re.sub(r'<[^>]+>', ' ', p)).split())
            if n > MAX_P:
                errs.append(f'"{title}": a paragraph has {n} words (max {MAX_P}): "{html.unescape(re.sub(r"<[^>]+>", "", p)).strip()[:70]}..."')
        budget = BUDGET.get(title)
        if title == 'Interview angle' and senior:
            budget = 220
        if budget and words(body) > budget:
            errs.append(f'"{title}": {words(body)} words (budget {budget})')
        if title == 'More examples':
            n_ex = len(re.findall(r'<p><b>Example \d', body))
            if n_ex < 2:
                errs.append('"More examples": needs at least 2 examples, each starting <p><b>Example N: ...</b>')
    for need in ('Real-life scenario', 'More examples'):
        if need not in titles:
            errs.append(f'missing the "{need}" section')
    desi = re.findall(r'<div class="desi">(.*?)</div>', s, re.S)
    if not 2 <= len(desi) <= 4:
        errs.append(f'{len(desi)} Hinglish notes (want 2 to 4)')
    for d in desi:
        if not d.strip().startswith('<b>Hinglish mein</b>'):
            errs.append('a Hinglish note must start with <b>Hinglish mein</b>')
        n = len(html.unescape(re.sub(r'<[^>]+>', ' ', d)).split())
        if n > 52:
            errs.append(f'a Hinglish note has {n} words (max 50)')
        if re.search('[ऀ-ॿ]', d):
            errs.append('a Hinglish note uses Devanagari; write Hindi in Roman letters')
    return errs


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in PROJECTS:
        print(__doc__)
        return 2
    base = os.path.join(ROOT, PROJECTS[sys.argv[1]], 'src', 'lessons')
    names = sys.argv[2:]
    bad = 0
    lessons = [n for n in sorted(os.listdir(base)) if os.path.isdir(os.path.join(base, n)) and (not names or n in names)]
    for n in lessons:
        errs = check(os.path.join(base, n))
        if errs:
            bad += 1
            print(f'[STYLE] {n}\n  ' + '\n  '.join(errs[:12]))
        else:
            print(f'[OK] {n}')
    print(f'\n{len(lessons)} lessons, {bad} need work')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
