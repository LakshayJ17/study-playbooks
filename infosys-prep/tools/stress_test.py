#!/usr/bin/env python3
"""Stress-test the solutions against a slow, obviously-correct brute force.

Each folder (src/problems/<id> or src/concepts/<id>) may have a stress.py with:
    gen(rng)   -> str   a random SMALL input (in the same format as tests.txt)
    brute(inp) -> str   the correct output for that input, computed the slow, simple way
    big(rng)   -> str   (optional) one input at the maximum constraints, for timing

Usage:
    python3 tools/stress_test.py two-sum kadane          some folders
    python3 tools/stress_test.py --all                   every folder that has stress.py
    options: --n 200 (random cases per folder), --seed 1

For every random input, sol.py, Main.java and MainScanner.java must all print exactly what
brute() prints. With big(), each version is timed once; it is flagged as SLOW when Java takes
more than 2 s or Python more than 5 s.
"""
import importlib.util, os, random, shutil, subprocess, sys, tempfile, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIRS = [os.path.join(ROOT, 'src', 'problems'), os.path.join(ROOT, 'src', 'concepts')]
LIMIT = {'python': 5.0, 'java': 2.0, 'java-sc': 2.0}   # alternative solutions are timed but only reported
def limit(label):
    return LIMIT.get(label, float('inf'))


def norm(s):
    return '\n'.join(line.rstrip() for line in s.strip().splitlines())


def find(name):
    for d in DIRS:
        p = os.path.join(d, name)
        if os.path.isdir(p):
            return p
    return None


def load(folder):
    spec = importlib.util.spec_from_file_location('stress_' + os.path.basename(folder).replace('-', '_'),
                                                  os.path.join(folder, 'stress.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def runners(folder, tmp):
    out = {'python': ['python3', os.path.join(folder, 'sol.py')]}
    for k in range(1, 4):
        if os.path.exists(os.path.join(folder, f'alt{k}.py')):
            out[f'alt{k}-py'] = ['python3', os.path.join(folder, f'alt{k}.py')]
    if os.path.exists(os.path.join(folder, 'brute.py')):
        out['brute-py'] = ['python3', os.path.join(folder, 'brute.py')]
    files = [('java', 'Main.java'), ('java-sc', 'MainScanner.java'), ('brute-java', 'Brute.java')] + [(f'alt{k}-java', f'Alt{k}.java') for k in range(1, 4)]
    for label, fn in files:
        src = os.path.join(folder, fn)
        if not os.path.exists(src):
            continue
        d = os.path.join(tmp, label)
        os.makedirs(d)
        shutil.copyfile(src, os.path.join(d, 'Main.java'))
        c = subprocess.run(['javac', '-d', d, os.path.join(d, 'Main.java')], capture_output=True, text=True)
        if c.returncode:
            raise RuntimeError(f'{fn} does not compile:\n{c.stderr[-800:]}')
        out[label] = ['java', '-Xss64m', '-cp', d, 'Main']
    return out


def run(cmd, inp, timeout=60):
    t = time.perf_counter()
    r = subprocess.run(cmd, input=inp, capture_output=True, text=True, timeout=timeout)
    return r.returncode, r.stdout, r.stderr, time.perf_counter() - t


def test(folder, n, seed):
    name = os.path.basename(folder)
    if not os.path.exists(os.path.join(folder, 'stress.py')):
        print(f'[SKIP] {name}: no stress.py')
        return None
    mod = load(folder)
    rng = random.Random(seed)
    tmp = tempfile.mkdtemp()
    ok = True
    try:
        cmds = runners(folder, tmp)
        for i in range(n):
            inp = mod.gen(rng)
            if not inp.endswith('\n'):
                inp += '\n'
            exp = norm(str(mod.brute(inp)))
            for label, cmd in cmds.items():
                code, out, err, _ = run(cmd, inp)
                if code != 0 or norm(out) != exp:
                    print(f'[FAIL] {name} {label} on random case {i + 1}\n--- input ---\n{inp}--- brute says ---\n{exp}\n'
                          f'--- {label} says ---\n{norm(out)}' + (f'\n--- stderr ---\n{err[-500:]}' if err.strip() else ''))
                    return False
        line = f'[PASS] {name}: {n} random cases agree with brute force ({", ".join(cmds)})'
        if hasattr(mod, 'big'):
            inp = mod.big(random.Random(seed + 7))
            if not inp.endswith('\n'):
                inp += '\n'
            outs, times = {}, []
            for label, cmd in cmds.items():
                if label.startswith('brute'):
                    continue   # brute force is meant to be slow on the biggest input
                code, out, err, secs = run(cmd, inp, timeout=120)
                if code != 0:
                    print(f'[FAIL] {name} {label} crashed on the big input: {err[-400:]}')
                    return False
                outs[label] = norm(out)
                slow = secs > limit(label)
                ok = ok and not slow
                times.append(f'{label} {secs:.2f}s' + (' SLOW' if slow else ''))
            if len(set(outs.values())) > 1:
                print(f'[FAIL] {name}: versions disagree on the big input')
                return False
            line += f'; big input ({len(inp) // 1024} KB): ' + ', '.join(times)
        print(line if ok else line.replace('[PASS]', '[SLOW]'))
        return ok
    except Exception as e:  # noqa: BLE001 - report and continue with the next folder
        print(f'[FAIL] {name}: {e}')
        return False
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main():
    args = sys.argv[1:]
    n = int(args[args.index('--n') + 1]) if '--n' in args else 200
    seed = int(args[args.index('--seed') + 1]) if '--seed' in args else 1
    skip = {args[i + 1] for i, a in enumerate(args) if a in ('--n', '--seed')}
    names = [a for a in args if not a.startswith('--') and a not in skip]
    if '--all' in args:
        names = sorted(n_ for d in DIRS if os.path.isdir(d) for n_ in os.listdir(d)
                       if os.path.exists(os.path.join(d, n_, 'stress.py')))
    bad = 0
    for nm in names:
        folder = find(nm)
        if not folder:
            print(f'[FAIL] {nm}: no such folder'); bad += 1; continue
        if test(folder, n, seed) is False:
            bad += 1
    print(f'\n{len(names)} folders, {bad} failed or slow')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
