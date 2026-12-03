#!/usr/bin/env python3
"""Run every lab in labs/ (Node.js .js, single-file Java .java and Python .py files) and check its output.

  python3 tools/test_labs.py                 run all labs
  python3 tools/test_labs.py 03_rest_api     run some labs
  python3 tools/test_labs.py --show ...      also print each lab's output
  python3 tools/test_labs.py --python /path/to/venv/bin/python
        interpreter for the Python labs (default: $FULLSTACK_LABS_PYTHON, else this python3)

A lab that needs a package which is not installed is SKIPPED, and the report says how to install it:
Python labs that import fastapi need `pip install -r labs/requirements.txt`; Node labs that
require('express') need `npm install` in labs/.

Each lab needs labs/tests/<lab>.expect: one text per line that must appear in the output
(blank lines and lines starting with # are ignored). labs/tests/<lab>.stdin, if present, is typed in.
"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LABS = os.path.join(ROOT, 'labs')


def missing_package(fn, code, py, have):
    if fn.endswith('.py') and re.search(r'^\s*from fastapi', code, re.M):
        if 'py' not in have:
            have['py'] = subprocess.run([py, '-c', 'import fastapi, httpx'], capture_output=True).returncode == 0
        if not have['py']:
            return f'{py} cannot import fastapi and httpx (pip install -r labs/requirements.txt, or use --python with a venv that has them)'
    if fn.endswith('.js') and re.search(r"require\(['\"]express['\"]\)", code):
        if 'js' not in have:
            have['js'] = subprocess.run(['node', '-e', "require.resolve('express')"], cwd=LABS, capture_output=True).returncode == 0
        if not have['js']:
            return 'express is not installed (run npm install in labs/)'
    return ''


def main():
    args = sys.argv[1:]
    show = '--show' in args
    py = args[args.index('--python') + 1] if '--python' in args else os.environ.get('FULLSTACK_LABS_PYTHON', sys.executable)
    wanted = {a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] != '--python')}
    files = sorted(f for f in os.listdir(LABS) if re.fullmatch(r'\d\d_[a-z0-9_]+\.(js|java|py)', f)) if os.path.isdir(LABS) else []
    fails = skips = count = 0
    have = {}
    for fn in files:
        stem = fn.rsplit('.', 1)[0]
        if wanted and stem not in wanted:
            continue
        code = open(os.path.join(LABS, fn), encoding='utf-8').read()
        missing = missing_package(fn, code, py, have)
        if missing:
            print(f'[SKIP] {stem}: {missing}')
            skips += 1
            continue
        count += 1
        cmd = {'js': ['node', fn], 'java': ['java', fn], 'py': [py, fn]}[fn.rsplit('.', 1)[1]]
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
    print(f'\n{count} labs, {fails} failures' + (f', {skips} skipped (packages not installed)' if skips else ''))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
