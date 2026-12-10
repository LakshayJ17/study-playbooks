# Content contract — Infy Coding Playbook

The site is built by `tools/build.py` from folders under `src/`. Every folder follows this contract.
The reader is a fresher preparing for the Infosys coding round who finds theory hard to absorb.
Write for them: short sentences, everyday words, one idea per sentence, concrete numbers before
symbols. Explain *why* each step works. Never say "obviously", "trivially", "simply" or "it is easy to see".
No emoji. Indian English is fine (e.g. "marks", "test cases").

Reference example (copy its style and structure): `src/problems/monster/`.

## Topic ids (use only these)
`complexity, hashing, prefix-sum, two-pointers, sliding-window, binary-search, sorting-greedy,
stack, recursion, dp, graphs, bits, math, linked-list`

## Problem folder: `src/problems/<id>/`
| file | what |
|---|---|
| `meta.json` | see below |
| `writeup.html` | HTML fragment (no html/head/body tags) |
| `sol.py`, `Main.java` (class `Main`) | full programs: read stdin, print stdout. (`sol.cpp` is optional and not shipped: the reader uses Python and Java.) |
| `tests.txt` | sample tests + your own edge tests (at least 4 cases, include the official samples) |
| `tracer.js` | optional but strongly wanted: step-by-step player for the sample |

### meta.json
```json
{
  "id": "monster",
  "title": "Monster Quest",
  "difficulty": "Medium",
  "topics": ["sorting-greedy"],
  "source": "reported",
  "sourceNote": "Reported in Infosys SP/DSE coding tests (PrepInsta list, labelled the hardest in its set).",
  "summary": "Fight monsters in the best order to beat as many as you can.",
  "order": 10,
  "practice": [{"name": "LeetCode 2126 · Destroying Asteroids", "url": "https://leetcode.com/problems/destroying-asteroids/"}]
}
```
- `difficulty`: `Easy` | `Medium` | `Hard`
- `source`: `reported` (candidates/prep sites say Infosys asked it), `official-sample` (in an Infosys
  HackWithInfy sample paper), `classic` (standard problem commonly asked in Infosys-style rounds).
  If you had to reconstruct the statement because only the name was reported, say so in `sourceNote`.
- `order`: sort key inside the bank (lower first). Use the range you were given.
- `practice`: Up to three LeetCode or GeeksforGeeks links and one optional Take U Forward practice problem or walkthrough. Link directly to a verified match and label any important variation in the question.
- `complexity` (required): the build turns it into the "Time and space" section after the code. Plain text,
  no HTML; Unicode is fine (`× · ² ³ √ ≤ ≥ ⁵ ⁹`).
  ```json
  "complexity": {
    "n": "n = the number of monsters",
    "brute": {"idea": "Try every order of the monsters", "time": "O(n! × n)", "space": "O(n)"},
    "best": {"idea": "Sort by power, then one pass", "time": "O(n log n)", "space": "O(n)"},
    "timeWhy": "Sorting n monsters takes about n log n steps. The walk after it adds only n more steps.",
    "spaceWhy": "We keep the n (power, bonus) pairs in a list so that we can sort them.",
    "feel": "For n = 100,000: trying every order is impossible, while the sort needs about 1.7 million steps, far under a second."
  }
  ```
  - `n`: name every letter used in the O(...) strings (`"n = number of rows, m = number of columns"`).
  - `brute`: the "Brute force first" idea in a few words, with its time and space. `best`: the code shown.
  - `better` (optional): a middle step worth knowing, such as an O(n²) DP before an O(n) trick. Same shape as `brute`.
  - Write powers as `2^N` or with Unicode (`2ⁿ`, `n²`); the site shows `^x` as a superscript.
  - Space means **extra** memory beyond the input (auxiliary space). Write `O(1)` when only a few variables are used.
  - `timeWhy` / `spaceWhy`: 1–2 short sentences each that a beginner can check by counting loops and arrays.
  - `feel`: one sentence with real numbers at the largest constraint (about 10⁸ simple steps per second in Java,
    10⁷ in Python). Numbers must be correct: 10⁵ × log₂ 10⁵ ≈ 1.7 million, (10⁵)² = 10¹⁰.
- `revise` (required): one or two short sentences (under ~170 characters) with the key idea, for the Quick
  revision page. Plain text. Example: `"Sort monsters by power. Beat each one while experience ≥ its power, adding its bonus."`

### writeup.html — sections, in this order, each `<section class="part">` with an `<h3>`
1. `<h3>The question in simple words</h3>` — restate the task plainly. Then the sample:
   ```html
   <div class="sample">
     <div><b>Input</b><pre>2 123
   78 130
   10 0</pre></div>
     <div><b>Output</b><pre>2</pre></div>
   </div>
   <p class="why"><b>Why 2?</b> ...one or two sentences...</p>
   ```
   Also state the input format the code expects (it may differ from the original wording; say so).
2. `<h3>Understand it</h3>` — strip the story. Translate story words into data words using
   `<table class="mini"><tr><th>Story says</th><th>It really means</th></tr>...</table>`. Give a real-life
   analogy if it helps. Show a small static picture with `.cells` if useful (see below).
3. `<h3>Spot the pattern</h3>` — the clue words in the statement that point to the technique:
   ```html
   <ul class="clues">
     <li><span class="clue">"in any order"</span><span class="tech">we are free to sort first</span></li>
   </ul>
   <p>...one paragraph tying the clues to the technique, linking the concept page:
   <a href="#concept-sorting-greedy">Sorting &amp; Greedy</a>...</p>
   ```
4. `<h3>Brute force first</h3>` — the naive idea in 2–4 sentences, its complexity, and why it is too slow
   for the constraints (or that it is fine for partial marks). Always mention partial marks if relevant.
5. `<h3>The smart idea</h3>` — `<ol class="steps"><li>...</li></ol>` with 3–7 plain steps. Explain *why*
   it is correct in a `<div class="callout tip"><b>Why this works</b> ...</div>`.
6. `<h3>Watch it run</h3>` — `<div data-tracer="<id>"></div>` (only if you wrote tracer.js; otherwise a
   hand dry-run table `<table class="mini">` showing each step's variables).
7. `<h3>Code</h3>` — exactly `<div data-code></div>` (build inserts Python/Java tabs) and nothing else. The site adds
   a "Time and space" section after it from `meta.complexity`, so do not write a `<p class="cx">` line here.
8. `<h3>Traps to avoid</h3>` — `<ul class="traps"><li>...</li></ul>` 2–5 items (overflow → long/long long,
   empty input, duplicates, off-by-one, modulo, reading input).

Allowed building blocks inside writeups:
- `<code>` inline code, `<pre>` small snippets, `<b>`, `<i>`, `<a href="#concept-dp">` (concept links use
  `#concept-<topic-id>`; problem links use `#problem-<id>`).
- Callouts: `<div class="callout tip">`, `<div class="callout warn">`, `<div class="callout note">`.
- Static array picture: `<div class="cells"><span>3</span><span class="cur">5</span><span class="win">2</span></div>`
  — classes: `cur` (looking at now, amber), `win` (inside window/range, teal), `ok` (accepted, green),
  `bad` (rejected, red), `dim` (finished, grey), `ans` (part of answer, strong green), `cmp` (compared, outline).
  Add `<div class="cells-cap">caption</div>` right after for a caption.
- Tables: `<table class="mini">`.
- Inline SVG diagrams are allowed; use these classes so both light and dark themes work (never literal colors):
  `d-box` (normal box), `d-hl` (teal highlight box), `d-amber` (amber box), `d-ok`, `d-bad`,
  `d-text` (main text), `d-muted` (small grey text), `d-line` (stroke only), `d-arrow` (teal stroke line).
  Give the svg `viewBox`, `width="100%"`, a `role="img"` and an `aria-label`. Keep it under ~60 elements.

## Code style (Python and Java; C++ if you add the optional sol.cpp)
- Programs read from stdin and print to stdout, exactly like the exam. Same input format in every language.
- Python: `import sys` and `data = sys.stdin.read().split()` style reading. Wrap in `def main():`.
- Java: `public class Main`, fast reading with `BufferedReader` + `StreamTokenizer` or `StringTokenizer`.
  Use `long` where sums can exceed ~2·10^9.
- C++: `#include <bits/stdc++.h>`, `ios::sync_with_stdio(false); cin.tie(nullptr);`, `long long` for big sums.
- Short beginner-friendly comments on the key lines (what and why). No clever one-liners. Same variable
  names across the languages. Each program under ~60 lines.
- Run `python3 tools/test_all.py <id> ...` until every language passes. Add edge tests (n=1, duplicates,
  all equal, impossible case, large values for overflow).

## tracer.js — step-by-step player
```js
TRACE.register('monster', {
  inputs: [
    { id: 'e', label: 'Starting experience', value: '123' },
    { id: 'power', label: 'Power of each monster', value: '78 130' },
    { id: 'grid', label: 'Grid (one row per line)', value: '110\n010', type: 'textarea', rows: 3 }
  ],
  run(inp, T) {           // inp values are raw strings; T has helpers
    const e = T.int(inp.e, 'Starting experience');
    const p = T.ints(inp.power, 'Power');
    T.check(p.length <= 10, 'Use 10 monsters or fewer so the steps stay readable.');
    const frames = [];
    frames.push({
      note: 'Plain sentence about this step. <b>HTML</b> allowed.',
      arrays: [{ label: 'power', values: [...p], cls: { 0: 'cur' }, ptrs: { 0: 'i' } }],
      table: { title: 'dp', rowLabels: ['0','1'], colLabels: ['a','b'], cells: [[0,1],[1,2]], cls: { '1,0': 'cur' } },
      stack: { label: 'stack', values: [3, 5] },          // bottom -> top
      vars: { experience: e, beaten: 0 }
    });
    frames.push({ note: 'Final answer is 2.', done: true, result: '2', vars: {...} });
    return frames;
  }
});
```
Rules:
- Every frame is a snapshot: copy arrays (`[...arr]`, `T.clone(x)`) — never push the same mutable array.
- `note` is required on every frame. Speak to the reader: "We look at 78. 123 is at least 78, so we can win."
- Last frame must have `done: true` and a short `result` string.
- Default input = the official sample. Keep default runs under ~60 frames (hard cap 200).
- Validate input with `T.int`/`T.ints`/`T.check` so bad input shows a friendly message (never crash).
- Limit sizes with `T.check` (e.g. at most 12 elements, grid at most 8x8).
- Helpers: `T.int(s,name)`, `T.ints(s,name)`, `T.words(s)`, `T.str(s)`, `T.lines(s)`, `T.grid(s)`,
  `T.check(cond,msg)`, `T.clone(x)`, `T.range(n)`.
- `ptrs` labels are 1–3 characters (`i`, `j`, `L`, `R`, `mid`).
- Test with `node tools/test_tracers.js <id>`.

## Concept folder: `src/concepts/<id>/`
| file | what |
|---|---|
| `meta.json` | `{"id":"sliding-window","title":"Sliding Window","short":"one line","order":40}` |
| `concept.html` | fragment, sections below |
| `sol.py`, `Main.java`, `sol.cpp`, `tests.txt` | the template code as a runnable program solving one small classic task, tested |
| `tracer.js` | the visualizer for the concept (register with the concept id) |

concept.html sections, each `<section class="part">` with `<h3>`:
1. `<h3>In one line</h3>` — one sentence + `<p class="lede">`.
2. `<h3>Real-life picture</h3>` — an everyday analogy + a static picture (`.cells` or a small inline SVG).
3. `<h3>How it works</h3>` — `<ol class="steps">` plus a tiny worked example with real numbers.
4. `<h3>See it move</h3>` — `<div data-tracer="<concept-id>"></div>`.
5. `<h3>Template code</h3>` — one sentence naming the task the template solves, then `<div data-code></div>`
   and `<p class="cx">…</p>`.
6. `<h3>Clue words</h3>` — `<ul class="clues">` with 4–8 clue → technique rows. Then "When NOT to use it".
7. `<h3>Common mistakes</h3>` — `<ul class="traps">`.
8. `<h3>Variations you will meet</h3>` — 2–4 short variations with one-line ideas.
(The build appends a "Practise it here" list of problems tagged with this topic automatically.)
Optional: `<div class="callout note"><b>Memory hook</b> ...</div>` — a one-line phrase that is easy to remember.
