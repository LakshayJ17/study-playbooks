#!/usr/bin/env python3
"""Check the SP / DSE interview questions in src/interview/*.json.

  python3 tools/test_interview.py            every file
  python3 tools/test_interview.py part1      one file (src/interview/part1.json)

Each file is a JSON list of questions:
  {"id": "java-string-immutable",            unique, lowercase-with-dashes
   "topic": "Java",                          one of TOPICS below
   "level": "both" | "sp",                   "sp" = asked mostly in the deeper SP interview
   "q": "Why is String immutable in Java?",
   "short": "The 15-30 second answer to say first.",
   "a": "<p>...</p><ul>...</ul>",            the fuller answer, HTML (p, ul, ol, li, b, i, code, table.mini, pre data-l)
   "follow": [["A follow-up question?", "Its one-line answer."]],   optional, at most 2
   "link": "problem-two-sum"                 optional: problem-<id> or concept-<id> in this playbook
  }
Checks: shape and topics; unique ids; "short" at most 40 words; "a" at most 150 words of prose (code and
tables are not counted) and no <p> over 40 words; links point to real pages; allowed tags only;
every <pre data-l="java"> that contains "class Main" compiles and runs; every <pre data-l="sql"> is
non-empty. Write other Java snippets as short fragments (they are not compiled, so run them yourself).
"""
import glob, html, json, os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS = ['Introduction and project', 'DSA and problem solving', 'Coding questions', 'Java', 'OOP',
          'DBMS and SQL', 'Operating systems', 'Computer networks', 'SP round: going deeper', 'Puzzles', 'HR']
ALLOWED = {'p', 'ul', 'ol', 'li', 'b', 'i', 'code', 'table', 'tr', 'th', 'td', 'pre', 'sup', 'sub', 'br', 'a'}


def prose_words(h):
    t = re.sub(r'<(pre|table)[^>]*>.*?</\1>', ' ', h, flags=re.S)
    return len(html.unescape(re.sub(r'<[^>]+>', ' ', t)).split())


def main():
    names = sys.argv[1:]
    files = sorted(glob.glob(os.path.join(ROOT, 'src', 'interview', '*.json')))
    if names:
        files = [f for f in files if os.path.basename(f)[:-5] in names]
    problems = {os.path.basename(d) for d in glob.glob(os.path.join(ROOT, 'src', 'problems', '*'))}
    concepts = {os.path.basename(d) for d in glob.glob(os.path.join(ROOT, 'src', 'concepts', '*'))}
    errs, ids, total = [], {}, 0
    for f in files:
        try:
            items = json.load(open(f, encoding='utf-8'))
        except Exception as e:
            errs.append(f'{os.path.basename(f)}: not valid JSON: {e}')
            continue
        for k, x in enumerate(items):
            total += 1
            where = f'{os.path.basename(f)}[{k}] {x.get("id", "?")}'
            for key in ('id', 'topic', 'level', 'q', 'short', 'a'):
                if not isinstance(x.get(key), str) or not x[key].strip():
                    errs.append(f'{where}: missing "{key}"')
            if x.get('id') in ids:
                errs.append(f'{where}: id also used in {ids[x["id"]]}')
            ids[x.get('id')] = where
            if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', x.get('id', '')):
                errs.append(f'{where}: id must be lowercase-with-dashes')
            if x.get('topic') not in TOPICS:
                errs.append(f'{where}: topic must be one of {TOPICS}')
            if x.get('level') not in ('both', 'sp'):
                errs.append(f'{where}: level must be "both" or "sp"')
            if len(str(x.get('short', '')).split()) > 40:
                errs.append(f'{where}: "short" has {len(x["short"].split())} words (max 40)')
            a = x.get('a', '')
            if prose_words(a) > 150:
                errs.append(f'{where}: "a" has {prose_words(a)} words of prose (max 150)')
            for p in re.findall(r'<p[^>]*>(.*?)</p>', re.sub(r'<(pre|table)[^>]*>.*?</\1>', ' ', a, flags=re.S), re.S):
                n = len(html.unescape(re.sub(r'<[^>]+>', ' ', p)).split())
                if n > 40:
                    errs.append(f'{where}: a paragraph has {n} words (max 40)')
            for tag in set(re.findall(r'</?([a-z0-9]+)', re.sub(r'<pre[^>]*>.*?</pre>', '', a, flags=re.S))):
                if tag not in ALLOWED:
                    errs.append(f'{where}: tag <{tag}> is not allowed')
            fl = x.get('follow', [])
            if not isinstance(fl, list) or len(fl) > 2 or any(not (isinstance(y, list) and len(y) == 2) for y in fl):
                errs.append(f'{where}: "follow" must be at most 2 [question, answer] pairs')
            link = x.get('link')
            if link:
                kind, _, lid = link.partition('-')
                if not ((kind == 'problem' and lid in problems) or (kind == 'concept' and lid in concepts)):
                    errs.append(f'{where}: link "{link}" is not a page in this playbook')
            for m in re.finditer(r'<pre data-l="(\w+)"[^>]*>(.*?)</pre>', a, re.S):
                lang, code = m.group(1), html.unescape(m.group(2))
                if lang not in ('java', 'python', 'sql', 'bash', 'plaintext'):
                    errs.append(f'{where}: code language "{lang}" not allowed')
                if lang == 'java' and 'class Main' in code:
                    d = tempfile.mkdtemp(prefix='intq_')
                    try:
                        open(os.path.join(d, 'Main.java'), 'w').write(code)
                        c = subprocess.run(['javac', '-d', d, os.path.join(d, 'Main.java')], capture_output=True, text=True)
                        if c.returncode != 0:
                            errs.append(f'{where}: Java does not compile:\n{c.stderr[-500:]}')
                        else:
                            r = subprocess.run(['java', '-cp', d, 'Main'], capture_output=True, text=True, timeout=10, input='')
                            if r.returncode != 0:
                                errs.append(f'{where}: Java crashed:\n{r.stderr[-400:]}')
                    finally:
                        shutil.rmtree(d, ignore_errors=True)
                if lang == 'sql' and not code.strip():
                    errs.append(f'{where}: empty SQL block')
    for e in errs[:60]:
        print('[FAIL]', e)
    by = {}
    for f in files:
        for x in json.load(open(f, encoding='utf-8')):
            by[x.get('topic')] = by.get(x.get('topic'), 0) + 1
    print('\n' + ', '.join(f'{t}: {by[t]}' for t in TOPICS if t in by))
    print(f'{total} questions, {len(errs)} problems')
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main())
