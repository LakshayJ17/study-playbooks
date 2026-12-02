#!/usr/bin/env python3
"""Check the "Try it yourself" starter code of every problem.

  python3 tools/test_starters.py                 every problem
  python3 tools/test_starters.py two-sum kadane  some problems

A starter (starter.py and Starter.java, class Main) gives the reader the input format and the sample in
a comment on top, reads the whole input with plain input() / Scanner, and leaves solve() empty.
For each problem this checks:
  * both files exist; Starter.java compiles as Main and uses Scanner and public static void main
  * the comment on top has "Input:", "Output:", "Sample input:" and "Sample output:", and the sample
    input in the comment is the page's sample (the first case of tests.txt)
  * there is a "your code here" line, and the starter does NOT already print the right answer for
    every test (it must not contain the solution)
  * both run on every test input (under 3,000 characters, plus the largest one) without an error,
    so the input-reading part is right
"""
import os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from test_all import parse_tests, norm   # same tests.txt format


def run(cmd, inp, timeout=10):
    try:
        p = subprocess.run(cmd, input=inp, capture_output=True, text=True, timeout=timeout)
        return p.returncode, p.stdout, p.stderr
    except subprocess.TimeoutExpired:
        return -1, '', 'TIMEOUT'


def comment_sample(text, lang):
    """The lines under 'Sample input:' in the top comment, without the comment marks."""
    lines = text.splitlines()
    out, on = [], False
    for ln in lines:
        body = re.sub(r'^\s*(#|\*|/\*)\s?', '', ln).rstrip()
        if body.strip().lower().startswith('sample input'):
            on = True
            continue
        if on:
            if body.strip().lower().startswith('sample output') or ln.strip().startswith('*/'):
                break
            out.append(body.strip())
    return '\n'.join(x for x in out if x)


def check(folder):
    name = os.path.basename(folder)
    errs = []
    py, jv = os.path.join(folder, 'starter.py'), os.path.join(folder, 'Starter.java')
    for f in (py, jv):
        if not os.path.exists(f):
            errs.append(f'missing {os.path.basename(f)}')
    if errs:
        return errs
    cases = parse_tests(os.path.join(folder, 'tests.txt'))
    first_inp = '\n'.join(x.strip() for x in cases[0][0].strip().splitlines() if x.strip())
    sources = {'python': open(py, encoding='utf-8').read(), 'java': open(jv, encoding='utf-8').read()}
    for lang, src in sources.items():
        for word in ('Input:', 'Output:', 'Sample input:', 'Sample output:'):
            if word not in src:
                errs.append(f'{lang}: the top comment has no "{word}"')
        if 'your code here' not in src:
            errs.append(f'{lang}: no "your code here" line')
        if comment_sample(src, lang) != first_inp:
            errs.append(f'{lang}: the sample input in the comment is not the first case of tests.txt')
    if 'Scanner' not in sources['java'] or 'public static void main' not in sources['java'] or 'public class Main' not in sources['java']:
        errs.append('java: needs public class Main, public static void main and Scanner')
    build = tempfile.mkdtemp(prefix='starter_')
    try:
        shutil.copyfile(jv, os.path.join(build, 'Main.java'))
        c = subprocess.run(['javac', '-d', build, os.path.join(build, 'Main.java')], capture_output=True, text=True)
        runners = {'python': ['python3', py]}
        if c.returncode != 0:
            errs.append('java: compile error\n' + c.stderr[-800:])
        else:
            runners['java'] = ['java', '-cp', build, 'Main']
        small = [k for k, (inp, _) in enumerate(cases) if len(inp) < 3000]
        biggest = max(range(len(cases)), key=lambda k: len(cases[k][0]))
        picked = sorted(set(small) | {biggest})
        for lang, cmd in runners.items():
            right = 0
            for k in picked:
                inp, exp = cases[k]
                code, out, err = run(cmd, inp)
                if code != 0 or err.strip():
                    errs.append(f'{lang}: case {k + 1} crashed while reading the input: {err.strip()[-300:]}')
                    break
                right += norm(out) == norm(exp)
            else:
                if right == len(picked):
                    errs.append(f'{lang}: prints the right answer for every test; the starter must not contain the solution')
    finally:
        shutil.rmtree(build, ignore_errors=True)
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
            print(f'[FAIL] {os.path.basename(f)}\n  ' + '\n  '.join(errs[:8]))
        else:
            print(f'[OK] {os.path.basename(f)}')
    print(f'\n{len(folders)} problems, {bad} need work')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
