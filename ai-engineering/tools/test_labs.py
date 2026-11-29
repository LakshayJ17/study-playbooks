#!/usr/bin/env python3
"""Run every lab in labs/ and check its output.

  python3 tools/test_labs.py                     run all labs
  python3 tools/test_labs.py 01_vectors          run some labs
  python3 tools/test_labs.py --show 01_vectors   also print each lab's output
  python3 tools/test_labs.py --python /path/to/venv/bin/python
        interpreter for the model labs (needs the anthropic package; default: $AI_LABS_PYTHON, else python3)
  python3 tools/test_labs.py --live              model labs talk to the real Ollama on this laptop
        (free; needs `ollama serve` and the model pulled); only checks that they finish cleanly

Each lab needs labs/tests/<lab>.expect: one text per line that must appear in the output
(blank lines and lines starting with # are ignored). A lab may also have labs/tests/<lab>.stdin,
which is typed into the lab.

Model labs (their "Needs:" line mentions the anthropic package) run twice against
tools/mock_claude.py, never a real paid API:
  1. the free default (the lab thinks it is talking to Ollama), checked against the .expect file;
  2. with --claude (the lab thinks it is talking to Claude), checked for a clean finish.
A lab whose code handles a "--model" flag (lab 19) is also run with --model in both ways.
"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LABS = os.path.join(ROOT, 'labs')
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import mock_claude  # noqa: E402

CLEAN = ('ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_PROFILE', 'ANTHROPIC_API_KEY', 'ANTHROPIC_BASE_URL', 'LOCAL_LLM_URL')


def run(py, fn, args, env, stdin):
    try:
        r = subprocess.run([py, fn] + args, cwd=LABS, input=stdin, capture_output=True, text=True, timeout=600, env=env)
    except subprocess.TimeoutExpired:
        return '', ['took longer than 10 minutes']
    errs = []
    if r.returncode != 0:
        errs.append(f'exit code {r.returncode}: {(r.stderr or r.stdout).strip()[-600:]}')
    elif 'Traceback' in r.stderr:
        errs.append('printed a traceback: ' + r.stderr.strip()[-400:])
    return r.stdout, errs


def main():
    args = sys.argv[1:]
    show, live = '--show' in args, '--live' in args
    py_api = os.environ.get('AI_LABS_PYTHON', 'python3')
    if '--python' in args:
        py_api = args[args.index('--python') + 1]
    wanted = {a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] != '--python')}
    has_sdk = subprocess.run([py_api, '-c', 'import anthropic'], capture_output=True).returncode == 0
    srv = mock_claude.start()
    base = f'http://127.0.0.1:{srv.server_address[1]}'
    files = sorted(f for f in os.listdir(LABS) if re.fullmatch(r'\d\d_[a-z0-9_]+\.py', f))
    fails = skips = count = 0
    for fn in files:
        stem = fn[:-3]
        if wanted and stem not in wanted:
            continue
        count += 1
        code = open(os.path.join(LABS, fn), encoding='utf-8').read()
        needs = (re.search(r'^Needs:\s*(.+)$', code, re.M) or [None, ''])[1]
        api = 'anthropic' in needs.lower()
        has_model_flag = '"--model"' in code
        exp_p = os.path.join(LABS, 'tests', stem + '.expect')
        stdin_p = os.path.join(LABS, 'tests', stem + '.stdin')
        stdin = open(stdin_p, encoding='utf-8').read() if os.path.exists(stdin_p) else ''
        errs = []
        if not os.path.exists(exp_p):
            errs.append(f'missing labs/tests/{stem}.expect')
        if (api or has_model_flag) and not has_sdk:
            print(f'[SKIP] {stem}: {py_api} cannot import anthropic (use --python with a venv that has it)')
            skips += 1
            continue
        env = {k: v for k, v in os.environ.items() if k not in CLEAN}
        env.update(PYTHONIOENCODING='utf-8', PYTHONDONTWRITEBYTECODE='1')
        local_env = dict(env) if live else dict(env, LOCAL_LLM_URL=base)
        claude_env = dict(env, ANTHROPIC_BASE_URL=base, ANTHROPIC_API_KEY='mock-key')

        before = len(mock_claude.REQUESTS)
        out, e = run(py_api if api else sys.executable, fn, [], local_env if api else env, stdin)
        errs += e
        if os.path.exists(exp_p) and not live:
            for line in open(exp_p, encoding='utf-8').read().splitlines():
                if line.strip() and not line.startswith('#') and line.strip() not in out:
                    errs.append(f'expected output missing: {line.strip()!r}')
        if show:
            print(f'----- {stem} -----\n{out}')
        if api and not live:
            reqs = [q for q in mock_claude.REQUESTS[before:] if q['path'] == '/v1/messages']
            if not reqs:
                errs.append('free mode made no request to the local model')
            if any(q['body'].get('model', '').startswith('claude') for q in reqs):
                errs.append('free mode sent a request to a Claude model')
        extra = []
        if api:
            extra.append((['--claude'], claude_env))
        if has_model_flag:
            extra += [(['--model'], local_env), (['--model', '--claude'], claude_env)]
        for flags, fenv in extra:
            if live and '--claude' in flags:
                continue
            before = len(mock_claude.REQUESTS)
            o2, e2 = run(py_api, fn, flags, fenv, stdin)
            errs += [f'with {" ".join(flags)}: {x}' for x in e2]
            if show:
                print(f'----- {stem} {" ".join(flags)} -----\n{o2}')
            if '--claude' in flags:
                reqs = [q for q in mock_claude.REQUESTS[before:] if q['path'] == '/v1/messages']
                if not reqs:
                    errs.append(f'with {" ".join(flags)}: made no request')
                if any(q['body'].get('model') != 'claude-opus-5-5' for q in reqs):
                    errs.append(f'with {" ".join(flags)}: did not use claude-opus-5-5')
        if errs:
            fails += 1
            print(f'[FAIL] {stem}\n  ' + '\n  '.join(errs[:10]))
        else:
            mode = ' (free mode + --claude, mock server)' if api and not live else ' (live, local model)' if api else ''
            print(f'[PASS] {stem}{mode}')
    srv.shutdown()
    print(f'\n{count} labs, {fails} failures, {skips} skipped')
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
