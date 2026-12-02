#!/usr/bin/env python3
"""Check every example shown in "The question in simple words" against the real solution.

  python3 tools/test_examples.py                 every problem
  python3 tools/test_examples.py heroes two-sum  some problems

Every <div class="sample"> block in a problem's first section (the page sample and the extra
examples) holds <b>Input</b><pre>...</pre> and <b>Output</b><pre>...</pre>. This runs sol.py on each
input and compares its output with the one printed on the page. It also checks that the question
shows at least 3 examples (the sample plus 2 more).
"""
import html, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def norm(s):
    return '\n'.join(line.rstrip() for line in s.strip().splitlines())


def check(folder):
    name = os.path.basename(folder)
    page = os.path.join(folder, 'writeup.html')
    s = open(page, encoding='utf-8').read()
    first = re.findall(r'<section class="part">(.*?)</section>', s, re.S)[0]
    samples = re.findall(r'<div class="sample">(.*?)</div>\s*</div>', first, re.S)
    errs = []
    if len(samples) < 3:
        errs.append(f'{len(samples)} examples in the question (want at least 3: the sample plus 2 more)')
    for k, block in enumerate(samples, 1):
        pres = re.findall(r'<pre>(.*?)</pre>', block, re.S)
        if len(pres) != 2:
            errs.append(f'example {k}: needs one Input <pre> and one Output <pre>')
            continue
        inp, want = (html.unescape(re.sub(r'<[^>]+>', '', p)) for p in pres)
        try:
            r = subprocess.run(['python3', os.path.join(folder, 'sol.py')], input=inp.strip() + '\n',
                               capture_output=True, text=True, timeout=20)
        except subprocess.TimeoutExpired:
            errs.append(f'example {k}: sol.py timed out')
            continue
        if r.returncode != 0:
            errs.append(f'example {k}: sol.py crashed: {r.stderr.strip()[-200:]}')
        elif norm(r.stdout) != norm(want):
            errs.append(f'example {k}: the page says {norm(want)!r} but sol.py prints {norm(r.stdout)!r}')
    return errs


def main():
    names = sys.argv[1:]
    base = os.path.join(ROOT, 'src', 'problems')
    folders = [os.path.join(base, n) for n in sorted(os.listdir(base))
               if os.path.isdir(os.path.join(base, n)) and (not names or n in names)]
    bad = 0
    for f in folders:
        errs = check(f)
        if errs:
            bad += 1
            print(f'[FAIL] {os.path.basename(f)}\n  ' + '\n  '.join(errs))
        else:
            print(f'[OK] {os.path.basename(f)}')
    print(f'\n{len(folders)} problems, {bad} need work')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
