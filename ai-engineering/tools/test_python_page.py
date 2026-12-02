#!/usr/bin/env python3
"""Run every Python snippet on src/pages/python.html and compare it with the output shown under it.

  python3 tools/test_python_page.py

Each <pre data-snip="python"> must be followed by a <pre data-snip="plaintext"> holding its exact
output. Snippets marked data-norun (they need the network) are only checked to compile.
"""
import html, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, 'src', 'pages', 'python.html')
PRE = re.compile(r'<pre data-snip="(python|plaintext)"([^>]*)>(.*?)</pre>', re.S)


def main():
    blocks = [(kind, attrs, html.unescape(body).strip('\n').rstrip()) for kind, attrs, body in PRE.findall(open(PAGE, encoding='utf-8').read())]
    failed = ran = 0
    for i, (kind, attrs, code) in enumerate(blocks):
        if kind != 'python':
            continue
        if i + 1 >= len(blocks) or blocks[i + 1][0] != 'plaintext':
            print(f'FAIL snippet {ran + 1}: no output block after it:\n{code}\n')
            failed += 1
            continue
        ran += 1
        expected = blocks[i + 1][2]
        first = code.splitlines()[0]
        if 'data-norun' in attrs:
            try:
                compile(code, 'snippet', 'exec')
                print(f'ok   (compile only) {first}')
            except SyntaxError as e:
                print(f'FAIL snippet {ran}: {e}')
                failed += 1
            continue
        if len(code.splitlines()) > 10:
            print(f'FAIL snippet {ran}: longer than 10 lines: {first}')
            failed += 1
        with tempfile.TemporaryDirectory() as work:
            env = {k: v for k, v in os.environ.items() if k != 'LOCAL_LLM_MODEL'}
            done = subprocess.run([sys.executable, '-c', code], cwd=work, env=env,
                                  capture_output=True, text=True, timeout=30)
        got = (done.stdout + done.stderr).rstrip()
        if done.returncode == 0 and got == expected:
            print(f'ok   {first}')
        else:
            failed += 1
            print(f'FAIL snippet {ran}: {first}\n--- expected\n{expected}\n--- got\n{got}\n')
    print(f'\n{ran - failed} of {ran} snippets passed')
    return 1 if failed or not ran else 0


if __name__ == '__main__':
    sys.exit(main())
