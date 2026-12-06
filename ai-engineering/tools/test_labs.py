#!/usr/bin/env python3
"""Run every lab in labs/ and check its output.

  python3 tools/test_labs.py                     run all labs
  python3 tools/test_labs.py 01_vectors          run some labs
  python3 tools/test_labs.py --show 01_vectors   also print each lab's output
  python3 tools/test_labs.py --python /path/to/venv/bin/python
        interpreter for the model labs (needs the openai package; default: $AI_LABS_PYTHON, else python3)

Each lab needs labs/tests/<lab>.expect: one text per line that must appear in the output
(blank lines and lines starting with # are ignored). A lab may also have labs/tests/<lab>.stdin,
which is typed into the lab.

Model labs (they import openai at the top) run against tools/mock_openai.py, a fake
OpenAI-compatible server: LLM_BASE_URL points at it, so no real service (and never the local
Ollama) is called. A lab whose code handles a "--model" flag (lab 19) is also run with --model.
At the end, lab 10 is run with a missing key, a wrong key, a used-up free limit, an unknown
model and an unreachable server, and must print one friendly line (no traceback) each time.
"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LABS = os.path.join(ROOT, 'labs')
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import mock_openai  # noqa: E402

DEFAULT_MODEL = 'openai/gpt-oss-120b'   # the model each lab uses when LLM_MODEL is not set
DEFAULT_EMBED = 'gemini-embedding-001'   # the embedding model labs 16 and 31 use when EMBED_MODEL is not set
SMALL_MODEL = 'openai/gpt-oss-20b'        # COMPARE_MODEL: the second model lab 35 times
CLEAN = ('LLM_BASE_URL', 'LLM_API_KEY', 'LLM_MODEL', 'OPENAI_API_KEY', 'OPENAI_BASE_URL',
         'EMBED_BASE_URL', 'EMBED_API_KEY', 'EMBED_MODEL', 'COMPARE_MODEL')


def run(py, fn, args, env, stdin):
    try:
        r = subprocess.run([py, fn] + args, cwd=LABS, input=stdin, capture_output=True, text=True, timeout=300, env=env)
    except subprocess.TimeoutExpired:
        return '', ['took longer than 5 minutes'], -1
    errs = []
    if r.returncode != 0:
        errs.append(f'exit code {r.returncode}: {(r.stderr or r.stdout).strip()[-600:]}')
    elif 'Traceback' in r.stderr:
        errs.append('printed a traceback: ' + r.stderr.strip()[-400:])
    return r.stdout + r.stderr, errs, r.returncode


def main():
    args = sys.argv[1:]
    show = '--show' in args
    py_api = args[args.index('--python') + 1] if '--python' in args else os.environ.get('AI_LABS_PYTHON', 'python3')
    wanted = {a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] != '--python')}
    has_sdk = subprocess.run([py_api, '-c', 'import openai'], capture_output=True).returncode == 0
    srv = mock_openai.start()
    base = f'http://127.0.0.1:{srv.server_address[1]}/v1'
    env = {k: v for k, v in os.environ.items() if k not in CLEAN}
    env.update(PYTHONIOENCODING='utf-8', PYTHONDONTWRITEBYTECODE='1')
    # All three are set, so a .env file in labs/ (read by load_dotenv) cannot change what the test uses
    mock_env = dict(env, LLM_BASE_URL=base, LLM_API_KEY=mock_openai.KEY, LLM_MODEL=DEFAULT_MODEL,
                    EMBED_BASE_URL=base, EMBED_API_KEY=mock_openai.KEY)
    files = sorted(f for f in os.listdir(LABS) if re.fullmatch(r'\d\d_[a-z0-9_]+\.py', f))
    fails = skips = count = 0
    for fn in files:
        stem = fn[:-3]
        if wanted and stem not in wanted:
            continue
        count += 1
        code = open(os.path.join(LABS, fn), encoding='utf-8').read()
        api = bool(re.search(r'^from openai import', code, re.M))   # a model lab imports openai at the top
        has_model_flag = '"--model"' in code
        exp_p = os.path.join(LABS, 'tests', stem + '.expect')
        stdin_p = os.path.join(LABS, 'tests', stem + '.stdin')
        stdin = open(stdin_p, encoding='utf-8').read() if os.path.exists(stdin_p) else ''
        errs = []
        if not os.path.exists(exp_p):
            errs.append(f'missing labs/tests/{stem}.expect')
        if (api or has_model_flag) and not has_sdk:
            print(f'[SKIP] {stem}: {py_api} cannot import openai (use --python with a venv that has it)')
            skips += 1
            continue
        if api and 'from llm import' in code:
            errs.append('imports llm.py; each lab must create its own OpenAI client')
        before = len(mock_openai.REQUESTS)
        out, e, _ = run(py_api if api else sys.executable, fn, [], mock_env, stdin)
        errs += e
        if os.path.exists(exp_p):
            for line in open(exp_p, encoding='utf-8').read().splitlines():
                if line.strip() and not line.startswith('#') and line.strip() not in out:
                    errs.append(f'expected output missing: {line.strip()!r}')
        if show:
            print(f'----- {stem} -----\n{out}')
        if has_model_flag:
            o2, e2, _ = run(py_api, fn, ['--model'], mock_env, stdin)
            errs += [f'with --model: {x}' for x in e2]
            if show:
                print(f'----- {stem} --model -----\n{o2}')
        reqs = mock_openai.REQUESTS[before:]
        if (api or has_model_flag) and not reqs:
            errs.append('made no request to the AI service')
        chat = [q for q in reqs if q['path'].endswith('/chat/completions')]
        if any(q['body'].get('model') not in (DEFAULT_MODEL, SMALL_MODEL) for q in chat):
            errs.append(f'did not use the default model {DEFAULT_MODEL}')
        if any(q['body'].get('model') != DEFAULT_EMBED for q in reqs if q['path'].endswith('/embeddings')):
            errs.append(f'did not use the default embedding model {DEFAULT_EMBED}')
        if errs:
            fails += 1
            print(f'[FAIL] {stem}\n  ' + '\n  '.join(errs[:10]))
        else:
            print(f'[PASS] {stem}' + (' (mock AI service)' if api or has_model_flag else ''))

    # The friendly errors, through lab 10: one short line, no traceback, a non-zero exit code
    cases = [('no key', dict(mock_env, LLM_API_KEY=''), 'Set LLM_API_KEY'),
             ('wrong key', dict(mock_env, LLM_API_KEY='wrong'), 'Invalid API Key'),
             ('free limit', dict(mock_env, LLM_MODEL='mock-rate-limited'), 'Rate limit reached'),
             ('unknown model', dict(mock_env, LLM_MODEL='no-such-model'), 'no-such-model'),
             ('no server', dict(mock_env, LLM_BASE_URL='http://127.0.0.1:9/v1'), 'Connection error')]
    if has_sdk and (not wanted or '10_first_call' in wanted):
        for label, case_env, message in cases:
            out, _, code = run(py_api, '10_first_call.py', [], case_env, '')
            ok = code not in (0, -1) and message in out and 'Traceback' not in out
            fails += not ok
            print(f'[{"PASS" if ok else "FAIL"}] friendly error: {label}' + ('' if ok else f'\n  got: {out.strip()[-300:]}'))
    srv.shutdown()
    print(f'\n{count} labs, {fails} failures, {skips} skipped')
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
