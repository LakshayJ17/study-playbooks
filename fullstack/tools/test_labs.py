#!/usr/bin/env python3
"""Run every lab in labs/ (Node.js .js files and single-file Java .java files) and check its output.

  python3 tools/test_labs.py                 run all labs
  python3 tools/test_labs.py 03_rest_api     run some labs
  python3 tools/test_labs.py --show ...      also print each lab's output

Each lab needs labs/tests/<lab>.expect: one text per line that must appear in the output
(blank lines and lines starting with # are ignored). labs/tests/<lab>.stdin, if present, is typed in.
"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LABS = os.path.join(ROOT, 'labs')


def main():
    args = sys.argv[1:]
    show = '--show' in args
    wanted = {a for a in args if not a.startswith('--')}
    files = sorted(f for f in os.listdir(LABS) if re.fullmatch(r'\d\d_[a-z0-9_]+\.(js|java)', f)) if os.path.isdir(LABS) else []
    fails = count = 0
    for fn in files:
        stem = fn.rsplit('.', 1)[0]
        if wanted and stem not in wanted:
            continue
        count += 1
        cmd = ['node', fn] if fn.endswith('.js') else ['java', fn]
        exp_p = os.path.join(LABS, 'tests', stem + '.expect')
        stdin_p = os.path.join(LABS, 'tests', stem + '.stdin')
        stdin = open(stdin_p, encoding='utf-8').read() if os.path.exists(stdin_p) else ''
        errs = []
        try:
            r = subprocess.run(cmd, cwd=LABS, input=stdin, capture_output=True, text=True, timeout=120)
            out = r.stdout
            if r.returncode != 0:
                errs.append(f'exit code {r.returncode}: {(r.stderr or r.stdout).strip()[-600:]}')
        except subprocess.TimeoutExpired:
            out = ''
            errs.append('took longer than 120 seconds')
        if not os.path.exists(exp_p):
            errs.append(f'missing labs/tests/{stem}.expect')
        else:
            for line in open(exp_p, encoding='utf-8').read().splitlines():
                if line.strip() and not line.startswith('#') and line.strip() not in out:
                    errs.append(f'expected output missing: {line.strip()!r}')
        if show:
            print(f'----- {stem} -----\n{out}')
        if errs:
            fails += 1
            print(f'[FAIL] {stem}\n  ' + '\n  '.join(errs[:10]))
        else:
            print(f'[PASS] {stem}')
    print(f'\n{count} labs, {fails} failures')
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
