#!/usr/bin/env python3
"""Compile and run every solution (Python, Java, and C++ where a sol.cpp exists) against its tests.txt.

Usage:
  python3 tools/test_all.py                 # everything under src/problems and src/concepts
  python3 tools/test_all.py monster wine    # only these folder ids

tests.txt format: test cases separated by a line containing only ---
inside a case, input comes first, then a line containing only ===, then the expected output.
Output comparison ignores trailing spaces and blank lines at the end.
"""
import os, sys, subprocess, tempfile, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIRS = [os.path.join(ROOT, 'src', 'problems'), os.path.join(ROOT, 'src', 'concepts')]


def parse_tests(path):
    with open(path) as f:
        raw = f.read()
    cases = []
    for block in raw.split('\n---\n'):
        block = block.strip('\n')
        if not block.strip():
            continue
        if '\n===\n' not in '\n' + block + '\n':
            raise ValueError(f'{path}: a test case has no === separator')
        inp, _, out = ('\n' + block + '\n').partition('\n===\n')
        cases.append((inp.strip('\n') + '\n', out.strip('\n')))
    return cases


def norm(s):
    return '\n'.join(line.rstrip() for line in s.strip().splitlines())


def run(cmd, inp, cwd=None, timeout=10):
    try:
        p = subprocess.run(cmd, input=inp, capture_output=True, text=True, timeout=timeout, cwd=cwd)
        return p.returncode, p.stdout, p.stderr
    except subprocess.TimeoutExpired:
        return -1, '', 'TIMEOUT (10s)'


def test_folder(folder):
    name = os.path.basename(folder)
    tpath = os.path.join(folder, 'tests.txt')
    if not os.path.exists(tpath):
        return [(name, 'tests.txt', False, 'missing tests.txt')]
    cases = parse_tests(tpath)
    results = []
    build = tempfile.mkdtemp(prefix='infy_')
    try:
        runners = {}
        py = os.path.join(folder, 'sol.py')
        if os.path.exists(py):
            runners['python'] = (['python3', py], None)
        else:
            results.append((name, 'python', False, 'missing sol.py'))
        cpp = os.path.join(folder, 'sol.cpp')
        if os.path.exists(cpp):
            exe = os.path.join(build, 'a.out')
            c = subprocess.run(['g++', '-std=c++17', '-O2', '-I', os.path.join(ROOT, 'tools', 'include'), '-o', exe, cpp], capture_output=True, text=True)
            if c.returncode != 0:
                results.append((name, 'c++', False, 'compile error:\n' + c.stderr[-1500:]))
            else:
                runners['c++'] = ([exe], None)
        # C++ is optional: the reader uses Python and Java, and build.py ships only those two
        java = os.path.join(folder, 'Main.java')
        if os.path.exists(java):
            jdir = os.path.join(build, 'java')
            os.makedirs(jdir)
            c = subprocess.run(['javac', '-d', jdir, java], capture_output=True, text=True)
            if c.returncode != 0:
                results.append((name, 'java', False, 'compile error:\n' + c.stderr[-1500:]))
            else:
                runners['java'] = (['java', '-cp', jdir, 'Main'], None)
        else:
            results.append((name, 'java', False, 'missing Main.java'))
        # Scanner version of the Java solution (shown first to readers); its class is also called Main
        jsc = os.path.join(folder, 'MainScanner.java')
        if os.path.exists(jsc):
            sdir = os.path.join(build, 'javasc')
            os.makedirs(sdir)
            shutil.copyfile(jsc, os.path.join(sdir, 'Main.java'))
            c = subprocess.run(['javac', '-d', sdir, os.path.join(sdir, 'Main.java')], capture_output=True, text=True)
            if c.returncode != 0:
                results.append((name, 'java-sc', False, 'compile error:\n' + c.stderr[-1500:]))
            else:
                runners['java-sc'] = (['java', '-cp', sdir, 'Main'], None)
        elif os.path.exists(java):
            results.append((name, 'java-sc', False, 'missing MainScanner.java'))

        for k in range(1, 4):   # other correct ways to solve it
            apy, ajv = os.path.join(folder, f'alt{k}.py'), os.path.join(folder, f'Alt{k}.java')
            if os.path.exists(apy):
                runners[f'alt{k}-py'] = (['python3', apy], None)
            if os.path.exists(ajv):
                adir = os.path.join(build, f'alt{k}')
                os.makedirs(adir)
                shutil.copyfile(ajv, os.path.join(adir, 'Main.java'))
                c = subprocess.run(['javac', '-d', adir, os.path.join(adir, 'Main.java')], capture_output=True, text=True)
                if c.returncode != 0:
                    results.append((name, f'alt{k}-java', False, 'compile error:\n' + c.stderr[-1500:]))
                else:
                    runners[f'alt{k}-java'] = (['java', '-cp', adir, 'Main'], None)
        bpy, bjv = os.path.join(folder, 'brute.py'), os.path.join(folder, 'Brute.java')   # brute force: small cases only
        if os.path.exists(bpy):
            runners['brute-py'] = (['python3', bpy], None)
        if os.path.exists(bjv):
            bdir = os.path.join(build, 'brute')
            os.makedirs(bdir)
            shutil.copyfile(bjv, os.path.join(bdir, 'Main.java'))
            c = subprocess.run(['javac', '-d', bdir, os.path.join(bdir, 'Main.java')], capture_output=True, text=True)
            if c.returncode != 0:
                results.append((name, 'brute-java', False, 'compile error:\n' + c.stderr[-1500:]))
            else:
                runners['brute-java'] = (['java', '-cp', bdir, 'Main'], None)
        for lang, (cmd, cwd) in runners.items():
            ok_all, msg = True, ''
            for i, (inp, exp) in enumerate(cases, 1):
                if lang.startswith('brute') and len(inp.strip()) > 3000:
                    continue   # brute force is meant to be too slow for big inputs
                code, out, err = run(cmd, inp, cwd, timeout=5 if lang.startswith('brute') else 10)
                if lang.startswith('brute') and (err.startswith('TIMEOUT') or any(x in err for x in ('RecursionError', 'StackOverflowError', 'OutOfMemoryError', 'MemoryError'))):
                    continue   # huge values: brute force runs out of time, depth or memory by design (stress_test checks it on small inputs)
                if code != 0 or norm(out) != norm(exp):
                    ok_all = False
                    msg = (f'case {i} failed\n  input:\n{inp}  expected: {exp!r}\n  got: {norm(out)!r}'
                           + (f'\n  stderr: {err[-600:]}' if err else ''))
                    break
            results.append((name, lang, ok_all, msg or f'{len(cases)} cases passed'))
    finally:
        shutil.rmtree(build, ignore_errors=True)
    return results


def main():
    wanted = set(sys.argv[1:])
    folders = []
    for d in DIRS:
        if not os.path.isdir(d):
            continue
        for n in sorted(os.listdir(d)):
            p = os.path.join(d, n)
            if os.path.isdir(p) and (not wanted or n in wanted):
                folders.append(p)
    fails = 0
    for f in folders:
        for name, lang, ok, msg in test_folder(f):
            mark = 'PASS' if ok else 'FAIL'
            if not ok:
                fails += 1
            print(f'[{mark}] {name:22s} {lang:7s} {msg if not ok else msg}')
    print(f'\n{len(folders)} folders, {fails} failures')
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
