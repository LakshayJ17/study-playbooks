#!/usr/bin/env python3
"""Run every Python snippet and compile + run every Java snippet in src/cheatsheet.js.

Each snippet runs on its own with a small prelude that defines the shared names it uses
but does not declare itself (br, a, cnt, ...). Prints each snippet's output so the
comments in the snippets can be compared by eye, and fails on any error.
Usage: python3 tools/test_cheatsheet.py
"""
import io, json, os, re, shutil, subprocess, sys, tempfile, contextlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STDIN = '3\n1 2 3\n4 5 6\n'

raw = subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.CHEATSHEET))",
                      os.path.join(ROOT, 'src', 'cheatsheet.js')], capture_output=True, text=True, check=True).stdout
groups = json.loads(raw)
items = [it for g in groups for it in g['items']]

PY_PRELUDE = "import sys, math, heapq, bisect\nfrom collections import Counter, deque\nnums = [3, 1, 2]\ncount = Counter([3, 1, 3])\n"
JAVA_PRELUDE = {  # name -> declaration, added only when the snippet uses the name without declaring it
    'br': 'BufferedReader br = new BufferedReader(new StringReader("3\\n1 2 3\\n4 5 6\\n"));',
    'nums': 'int[] nums = {3, 1, 2};',
    'count': 'HashMap<Integer, Integer> count = new HashMap<>(); count.put(3, 2); count.put(1, 1);',
    'h': 'PriorityQueue<Integer> h = new PriorityQueue<>();',
}

failures = 0
# ---------- Python ----------
for i, it in enumerate(items):
    buf = io.StringIO()
    old_in = sys.stdin
    sys.stdin = io.StringIO(STDIN)
    try:
        with contextlib.redirect_stdout(buf):
            exec(PY_PRELUDE + it['py'], {'__name__': '__snippet__'})
        print(f"[PY OK ] {it['t']}: {buf.getvalue().strip()!r}"[:160])
    except Exception as e:  # noqa
        failures += 1
        print(f"[PY FAIL] {it['t']}: {type(e).__name__}: {e}")
    finally:
        sys.stdin = old_in

# ---------- Java ----------
def declared(code, name):
    return re.search(r'[\w>\]]\s+' + re.escape(name) + r'\s*(=|;|:)', code) is not None

methods, members, calls = [], [], []
for i, it in enumerate(items):
    code = it['java']
    if it.get('javaMember'):
        members.append(code)
        continue
    pre = [d for n, d in JAVA_PRELUDE.items() if re.search(r'\b' + n + r'\b', code) and not declared(code, n)]
    code = code.replace('new InputStreamReader(System.in)', 'new StringReader("3\\n1 2 3\\n4 5 6\\n")')
    code = code.replace('new Scanner(System.in)', 'new Scanner("3\\n1 2 3\\n4 5 6\\n")')   # each Scanner snippet gets its own input
    body = '\n'.join(pre + [code])
    methods.append(f'    static void s{i}() throws Exception {{\n        System.out.println("--- {it["t"].replace(chr(34), "")}");\n{body}\n    }}')
    calls.append(f'        s{i}();')
members.append('static void members() { System.out.println("--- members"); System.out.println(gcd(12, 18) + " " + (12 / gcd(12, 18) * 18) + " " + power(2, 50, 1000000007L)); }')
calls.append('        members();')
src = ('import java.util.*;\nimport java.io.*;\npublic class Main {\n' + '\n'.join('    ' + m.replace('\n', '\n    ') for m in members) + '\n'
       + '\n'.join(methods) + '\n    public static void main(String[] args) throws Exception {\n' + '\n'.join(calls) + '\n    }\n}\n')
tmp = tempfile.mkdtemp()
try:
    with open(os.path.join(tmp, 'Main.java'), 'w') as f:
        f.write(src)
    c = subprocess.run(['javac', '-Xlint:none', 'Main.java'], cwd=tmp, capture_output=True, text=True)
    if c.returncode:
        failures += 1
        print('[JAVA COMPILE FAIL]\n' + c.stderr[:3000])
    else:
        # each snippet that reads input gets a fresh copy of stdin only in the first call; that is enough to check it runs
        r = subprocess.run(['java', '-cp', tmp, 'Main'], input=STDIN * 3, capture_output=True, text=True, timeout=20)
        print(r.stdout)
        if r.returncode:
            failures += 1
            print('[JAVA RUN FAIL]\n' + r.stderr[:2000])
        else:
            print('[JAVA OK ] all snippets compiled and ran')
finally:
    shutil.rmtree(tmp)

print(f'\n{len(items)} snippets, {failures} failures')
sys.exit(1 if failures else 0)
