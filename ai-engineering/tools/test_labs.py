#!/usr/bin/env python3
"""Run every lab in labs/ and check its output.

  python3 tools/test_labs.py                     run all labs
  python3 tools/test_labs.py 01_vectors          run some labs
  python3 tools/test_labs.py --show 01_vectors   also print each lab's output
  python3 tools/test_labs.py --python /path/to/venv/bin/python
        interpreter for the model labs (needs the anthropic package; default: $AI_LABS_PYTHON, else python3)
  python3 tools/test_labs.py --live              model labs talk to the real Ollama on this laptop
        (free; needs `ollama serve` and the model pulled); only checks that they finish cleanly
  python3 tools/test_labs.py --openai-mock       model labs use the free-cloud path of labs/llm.py
        (LLM_PROVIDER = groq, gemini, openrouter in turn) against tools/mock_openai.py, no key, no cost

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
import mock_openai  # noqa: E402

CLEAN = ('ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_PROFILE', 'ANTHROPIC_API_KEY', 'ANTHROPIC_BASE_URL', 'LOCAL_LLM_URL',
         'LLM_PROVIDER', 'LLM_MODEL', 'LLM_BASE_URL', 'GROQ_API_KEY', 'GEMINI_API_KEY', 'OPENROUTER_API_KEY')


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
    if '--openai-mock' in args:
        return openai_mock(args, show)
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


PROVIDERS = [('groq', 'Groq', 'GROQ_API_KEY', 'llama-3.3-70b-versatile'),
             ('gemini', 'Google Gemini', 'GEMINI_API_KEY', 'gemini-3.8-flash'),
             ('openrouter', 'OpenRouter', 'OPENROUTER_API_KEY', 'google/gemma-4-31b-it:free')]
# The cloud path has no thinking block and its own cost wording; the rest of each .expect file must match.
EXPECT_SWAPS = {'Model: qwen2.5:7b on your laptop through Ollama (free)': 'Model: {model} on the free tier of {name}',
                '(free, on your laptop)': '(free tier of {name})', 'block 0: thinking': None, 'block 1: text': 'block 0: text'}


def openai_mock(args, show):
    """Every model lab through the free-cloud path of labs/llm.py, against tools/mock_openai.py.
    Labs take turns on the three providers, so each provider's settings are used."""
    py_api = args[args.index('--python') + 1] if '--python' in args else os.environ.get('AI_LABS_PYTHON', 'python3')
    wanted = {a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] != '--python')}
    srv = mock_openai.start()
    base = f'http://127.0.0.1:{srv.server_address[1]}/v1'
    env = {k: v for k, v in os.environ.items() if k not in CLEAN}
    env.update(PYTHONIOENCODING='utf-8', PYTHONDONTWRITEBYTECODE='1', LLM_BASE_URL=base)
    fails = count = 0
    files = sorted(f for f in os.listdir(LABS) if re.fullmatch(r'\d\d_[a-z0-9_]+\.py', f))
    for fn in files:
        stem = fn[:-3]
        code = open(os.path.join(LABS, fn), encoding='utf-8').read()
        needs = (re.search(r'^Needs:\s*(.+)$', code, re.M) or [None, ''])[1]
        flags = [] if 'anthropic' in needs.lower() else ['--model'] if '"--model"' in code else None
        if flags is None or (wanted and stem not in wanted):
            continue
        provider, name, key_var, model = PROVIDERS[count % len(PROVIDERS)]
        count += 1
        lab_env = dict(env, LLM_PROVIDER=provider, **{key_var: mock_openai.KEY})
        stdin_p = os.path.join(LABS, 'tests', stem + '.stdin')
        stdin = open(stdin_p, encoding='utf-8').read() if os.path.exists(stdin_p) else ''
        before = len(mock_openai.REQUESTS)
        out, errs = run(py_api, fn, flags, lab_env, stdin)
        for line in open(os.path.join(LABS, 'tests', stem + '.expect'), encoding='utf-8').read().splitlines():
            line = line.strip()
            for old, new in EXPECT_SWAPS.items():
                if old in line:
                    line = line.replace(old, new.format(name=name, model=model)) if new else ''
            if line and not line.startswith('#') and line not in out:
                errs.append(f'expected output missing: {line!r}')
        reqs = mock_openai.REQUESTS[before:]
        if not reqs:
            errs.append('made no request to the provider')
        if any(q['body'].get('model') != model for q in reqs):
            errs.append(f'did not use the default model {model}')
        if show:
            print(f'----- {stem} ({provider}) -----\n{out}')
        if errs:
            fails += 1
            print(f'[FAIL] {stem} ({provider})\n  ' + '\n  '.join(errs[:10]))
        else:
            print(f'[PASS] {stem} (free cloud path as {provider}, mock server)')
    # The friendly errors: missing key, wrong key, free limit reached, unknown model, retired provider
    first = '10_first_call.py'
    cases = [('no key', {'LLM_PROVIDER': 'groq'}, 'No key found for Groq'),
             ('wrong key', {'LLM_PROVIDER': 'groq', 'GROQ_API_KEY': 'wrong'}, 'Groq did not accept your key'),
             ('free limit', {'LLM_PROVIDER': 'gemini', 'GEMINI_API_KEY': mock_openai.KEY, 'LLM_MODEL': 'mock-rate-limited'},
              'The free limit of Google Gemini is used up'),
             ('unknown model', {'LLM_PROVIDER': 'openrouter', 'OPENROUTER_API_KEY': mock_openai.KEY, 'LLM_MODEL': 'no-such-model'},
              'OpenRouter does not know the model no-such-model'),
             ('retired provider', {'LLM_PROVIDER': 'github'}, 'GitHub Models was retired')]
    if not wanted:
        for label, extra, message in cases:
            r = subprocess.run([py_api, first], cwd=LABS, capture_output=True, text=True, timeout=120, env=dict(env, **extra))
            text = r.stdout + r.stderr
            ok = r.returncode != 0 and message in text and 'Traceback' not in text
            fails += not ok
            print(f'[{"PASS" if ok else "FAIL"}] friendly error: {label}' + ('' if ok else f'\n  got: {text.strip()[-300:]}'))
    srv.shutdown()
    print(f'\n{count} model labs through the free-cloud path, {fails} failures')
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
