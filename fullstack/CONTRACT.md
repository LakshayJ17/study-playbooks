# Content contract: Full Stack Playbook

Read this whole file before writing. The site is built from `src/` by `tools/build.py`
(lessons in `src/lessons/<id>/`, labs in `labs/`, data in `src/data/`). Look at
`../ai-engineering/src/lessons/vectors/lesson.html` for the house
style of a finished lesson (calm, number-first, short sections).

## 1. The reader and the two tracks

The reader is a fresher in India who knows basic Java and Python and some DSA, studies mostly on a
**phone**, and learns best slowly: a small concrete example first, then a picture, then the rule,
then code. Busy or loud pages give them headaches.

- **Fresher track** (parts start, frontend, backend, data, ship, firstlook): teach from zero, to the
  depth a fresher interview expects. Where an advanced idea naturally comes up (for example caching
  while learning HTTP, or transactions while learning SQL), give a short, gentle "A first look"
  paragraph or callout: what it is and why it matters, in 3 to 5 sentences, no deep detail.
- **Part firstlook** ("A first look at advanced topics"): system design ideas explained gently for
  freshers: what each building block is for, one small example, no heavy maths.
- **Experienced track** (part senior): the depth asked of engineers with 2 to 8 years of
  experience. Go deep: mechanisms, trade-offs, failure modes, numbers, real interview questions.
  Still clear and calm; depth is not the same as jargon.

Write in short sentences and plain words. Define every new term the first time, in **bold**.
Use British/Indian spelling. No hype, no emoji, no exclamation marks. Never invent statistics,
benchmarks, salaries, dates or quotes; say "often" or "for example" instead. Avoid claims about
exact versions unless essential (prefer "Java 17 or newer", "recent versions of React").
Today is November 2026.

## 2. Files for a lesson

```
src/lessons/<id>/meta.json     metadata (below)
src/lessons/<id>/lesson.html   the lesson body
src/lessons/<id>/tracer.js     optional step-by-step player
labs/NN_name.js or NN_name.java   optional lab (section 6), with labs/tests/NN_name.expect
```

meta.json (valid JSON, no comments):
```json
{
  "id": "sql-basics", "title": "SQL Basics: SELECT, WHERE and JOIN", "part": "data", "order": 200,
  "minutes": 45, "short": "One sentence shown under the title.", "labs": [],
  "revise": {"idea": "Key idea in 1 to 2 sentences.", "remember": "One concrete thing to remember."},
  "quiz": [{"q": "Question?", "a": "Short answer; <b> and <code> allowed."}]
}
```
8 to 10 items, about half interview-style; the rest small "what does this print / which rows / why" questions.

## 3. lesson.html

A sequence of `<section class="part">` blocks, each starting with `<h3>`. The page adds the title,
quiz, lab links and pager. Never use `<h1>`, `<h2>`, `<script>` (outside playgrounds), inline
`style="..."` or `onclick`.

Typical order (adapt to the topic):
1. **In one line** — `<p class="lede">`.
2. **Real-life picture** — an everyday analogy; an inline SVG when it helps.
3. **A small example** — concrete code or data, worked through step by step.
4. **Try it** — a playground (section 4) where it fits.
5. Topic sections ("How it works", "The trade-off", "Under the hood" for experienced).
6. **In code** — key code (static snippet, playground or lab).
7. **Interview angle** — what interviewers ask about this and what a good answer contains
   (2 to 4 bullet points). For experienced lessons, include 2 or 3 likely follow-up questions.
8. **Common mistakes** — `<ul class="traps">` with `<li><b>Name.</b> text</li>`, then
   `<div class="callout note"><b>Memory hook</b> "one line"</div>`.

Building blocks (already styled): `<p>`, `<ul>`, `<ol>`, `<ol class="steps">`, `<b>`, `<code>`,
`<sup>`, `<table class="mini">` (first row `<th>`), `<div class="formula">` (monospace, keeps line
breaks), `<div class="callout note|tip|warn"><b>Title</b> text</div>`, `<p class="why">`,
`<ul class="clues"><li><span class="clue">..</span><span class="tech">..</span></li></ul>`.
Static code: `<pre data-snip="java">…</pre>` (also `javascript`, `typescript`, `bash`, `json`,
`sql`, `xml` for HTML, `css`, `yaml`, `dockerfile`), optional `data-name="UserController.java"`.
Inside `<pre>`, escape `<` as `&lt;`, `>` as `&gt;` and `&` as `&amp;`.
Links: `<a href="#lesson-<id>">`, `<a href="#lab-<id>">`, pages `#roadmap #setup #labs #glossary
#revision #interview #sources #ai-helper`; external links only to well-known stable pages.

SVG diagrams: `<svg viewBox="0 0 W H" width="100%" role="img" aria-label="…">`, W ≤ 640, classes
only: `d-box d-hl d-amber d-ok d-bad d-text d-muted d-line d-arrow`. No colours or fonts of your
own. Keep labels inside the box and apart from each other. Calm: few boxes, thin lines.

## 4. Playgrounds (run in the page, even offline on a phone)

Write the code inside a `<textarea>` exactly as it should appear (no escaping needed):

- `<textarea data-play="js">…</textarea>` runs JavaScript in a sandbox and shows `console.log`
  output. Must not use the DOM, `fetch`, `alert` or the network. It MUST print with
  `console.log`. Promises, async/await and `setTimeout` (under 1 s) are fine.
- `<textarea data-play="html">…</textarea>` renders a self-contained page (inline `<style>` and
  `<script>` allowed) in a 260 px sandboxed frame and shows its console output. No external URLs,
  no `alert`/`prompt`; a form's submit handler must call `event.preventDefault()`. The frame may
  have no size for its first instant, so measure layout inside `requestAnimationFrame` or on a click.
- `<textarea data-sql>…</textarea>` runs SQL (SQLite dialect) on a fresh copy of the sample shop
  database in `src/data/sql-seed.sql` (tables: customers, categories, products, orders,
  order_items, employees). Read that file first; use its real data. The last statement's rows are
  shown as a table. When SQLite differs from MySQL or PostgreSQL in a way that matters, say so in
  one sentence.
- Optional `data-name="Try it: …"` sets the box title. Put one sentence before each playground
  saying what to try changing.

## 5. Players (tracer.js)

Same as the AI playbook: `TRACE.register('<id>', { inputs: [...], run(inp, T) { return frames; } })`.
`T.num`, `T.nums`, `T.int`, `T.ints`, `T.words`, `T.str`, `T.lines`, `T.check(cond, msg)`, `T.r(x)`,
`T.range(n)`, `T.clone`. Frame fields only: `note` (required), `arrays`, `bars`, `table`, `stack`,
`msgs` (`[{role:'user'|'assistant'|'tool'|'system', title, text, cls}]`, good for request/response
flows: use title for "Browser", "Server", "Database"), `vars`, `done` + `result` + `resultLabel` on
the last frame. Classes `cur win ok bad dim ans cmp`. 5 to 40 frames for the sample input; round
decimals with `T.r`; bad input raises a friendly message. Use players for ideas that move: the
event loop, a request's journey, a JOIN, an index lookup, a cache, consistent hashing, a circuit
breaker, a rate limiter.

## 6. Labs (for a laptop; free)

One file in `labs/`: `NN_short_name.js` (Node.js, built-in modules only: node:http, node:crypto,
node:assert, node:test, node:events…) or `NN_short_name.java` (single file, JDK only, run with
`java NN_short_name.java`; one top-level public class is fine, any name). Header:
```
/* Lab NN · Title in a few words

What it shows: one or two sentences.
Run it:  node NN_short_name.js        (or: java NN_short_name.java)
Needs:   Node.js 18 or newer (free)   (or: Java 17 or newer, the free JDK)
*/
```
Exception for framework labs: `NN_name.py` (Python, header as `# Lab NN · Title` then `#` lines
with the same fields) may use the packages in `labs/requirements.txt`, and a `.js` lab may
`require('express')` from `labs/package.json`. `tools/test_labs.py` skips them (clearly reported)
when those packages are not installed; `--python` picks a venv.
Under 190 lines, beginner-readable, deterministic (seeded randomness), prints its working step by
step, and always finishes by itself (a server lab starts the server, calls it from the same
program, prints results and closes). Write `labs/tests/NN_short_name.expect` (4 to 10 lines that
must appear in the output).

## 7. Checks before you finish

```
python3 tools/build.py --check      # links, metadata, playground tags (warnings about other writers' missing lessons are fine)
node tools/test_snippets.js <ids>   # every JS and SQL playground runs
node tools/test_tracers.js <ids>    # players
python3 tools/test_labs.py <lab ids>
```

## 8. Curriculum (ids, part, order, labs)

| order | id | part | title | lab |
|---|---|---|---|---|
| 10 | how-the-web-works | start | How the Web Works | 01_http_journey.js |
| 20 | dev-tools | start | Your Free Developer Toolkit | — |
| 30 | git | start | Git and GitHub | — |
| 40 | html | frontend | HTML: Structure, Forms and Accessibility | — |
| 50 | css | frontend | CSS: Box Model, Flexbox and Grid | — |
| 60 | responsive | frontend | Responsive Design and Mobile First | — |
| 70 | js-basics | frontend | JavaScript Basics | — |
| 80 | js-functions | frontend | Functions, Scope, Closures and this | — |
| 90 | js-async | frontend | Async JavaScript and the Event Loop | 02_event_loop.js |
| 100 | dom | frontend | The DOM and Events | — |
| 110 | typescript | frontend | TypeScript Essentials | — |
| 120 | react | frontend | React: Components, Props and State | — |
| 130 | react-hooks | frontend | React Hooks, Effects and Data Fetching | — |
| 140 | http-rest | backend | HTTP and REST API Design | 03_rest_api.js |
| 150 | java-backend | backend | Java for Backend Developers | 04_java_collections.java |
| 160 | spring-boot | backend | Spring Boot: Building a REST API | 05_layered_api.java |
| 170 | node-express | backend | Node.js and Express | — |
| 180 | auth | backend | Login and Security: Sessions, JWT and OAuth | 06_jwt.js |
| 185 | fastapi | backend | Python Backend with FastAPI | 14_fastapi_notes.py |
| 186 | express-api | backend | Express in Depth: a Real API | 15_express_notes.js |
| 190 | testing | backend | Testing: Unit, Integration and End-to-End | 07_unit_tests.js |
| 200 | sql-basics | data | SQL Basics: SELECT, WHERE and JOIN | — |
| 210 | sql-advanced | data | SQL: GROUP BY, Subqueries and Window Functions | — |
| 220 | db-design | data | Database Design: Keys and Normalisation | — |
| 230 | indexes-transactions | data | Indexes and Transactions | — |
| 240 | orm-jpa | data | ORMs, JPA and the N+1 Problem | — |
| 250 | nosql | data | NoSQL: MongoDB and Redis | — |
| 260 | docker | ship | Docker and Containers | — |
| 270 | cicd-cloud | ship | CI/CD and the Cloud | — |
| 280 | web-security | ship | Web Security Basics: the OWASP Top 10 | — |
| 290 | system-design-intro | firstlook | A First Look at System Design | — |
| 300 | fresher-interview | firstlook | Projects and the Fresher Interview | — |
| 310 | sd-method | senior | System Design: A Method with Numbers | — |
| 320 | caching-deep | senior | Caching in Depth | 08_lru_cache.java |
| 330 | db-scaling | senior | Databases at Scale: Replication, Sharding and CAP | 09_consistent_hashing.js |
| 340 | microservices | senior | Microservices and Resilience | 10_circuit_breaker.js |
| 350 | messaging | senior | Message Queues and Kafka | — |
| 360 | java-concurrency | senior | Java Concurrency and the JVM | 11_race_condition.java |
| 370 | spring-internals | senior | Spring Internals: Beans, Proxies and Transactions | — |
| 380 | frontend-scale | senior | Frontend at Scale: Rendering, State and Performance | — |
| 390 | security-deep | senior | Security in Depth: Tokens, CORS, CSRF and OWASP | — |
| 400 | observability | senior | Performance and Observability | 12_percentiles.js |
| 410 | design-patterns | senior | Design Patterns and SOLID | — |
| 420 | sd-cases | senior | System Design Case Studies | 13_rate_limiter.js |
| 430 | senior-interview | senior | The Experienced Interview: Projects, Trade-offs and Leadership | — |

Data files: `src/data/glossary.json` `[{"term","def","see"?}]`,
`src/data/interview.json` `[{"level": "fresher"|"experienced", "topic", "q", "a"}]`.

## Simple words, examples, real-life scenarios and Hinglish (December 2026)

The reader asked for "more examples, real life scenarios and Hinglish / simpler language". They
study on a phone and stop reading when a page is a wall of text. These rules override anything
above that conflicts with them. `python3 site_tools/check_lessons.py <ai|fullstack> <ids>` (run
from the repository root) checks the measurable ones.

**Simple English**
- Sentences of about 8 to 18 words, one idea each. No `<p>` over 40 words; aim for 25.
- Everyday words: use, about, start, so, but, also (not utilise, approximately, initiate, hence,
  however, furthermore, leverage, robust, seamless, paradigm).
- Each new term: **bold**, then a plain meaning in a few words ("**latency**, the waiting time").
- Prefer numbered steps, short bullets and small tables over paragraphs.

**Indian, everyday context**
- Use situations the reader knows: UPI payments, booking a Tatkal train ticket at 10 am, a
  food-delivery or quick-commerce order, exam results day, a college fest registration form, a
  kirana shop's notebook, cricket scores, a WhatsApp group, a bank passbook, an Aadhaar-style ID
  number (not a real one). Money in ₹, big numbers in lakh and crore (also give the plain number
  once: 10 lakh = 1,000,000).
- In made-up scenarios, a real company may appear only as "an app like Swiggy or Zomato". Never
  invent how a real company works inside, its numbers, or its tech stack. Scenarios are
  hypothetical: "Suppose you work at a food-delivery startup ...".
- Well-known published facts stay, with their names: tools and products (Kafka, Redis, React),
  public papers and designs (Amazon's Dynamo paper, Twitter's Snowflake ids, "Attention Is All
  You Need"), and documented APIs (Stripe's Idempotency-Key header). Interviewers expect them.

**Real-life scenario** (a required section, `<h3>Real-life scenario</h3>`, placed right after the
main worked example: after "With real numbers" in AI lessons, after "A small example" or the
first main section in Full Stack lessons)
- A short, concrete work situation where this topic decides what happens:
  `<p><b>The situation.</b> ...</p>`, then `<ol class="steps">` of 3 to 6 one-line steps
  (what goes wrong or what is needed, what you do, what changes, with real numbers), then one
  line `<p><b>The lesson.</b> ...</p>`.
- Different from the "Real-life picture" analogy: the picture is an everyday comparison
  (a library, a tiffin box); the scenario is a job or project situation.

**More examples** (a required section, `<h3>More examples</h3>`, after the topic sections and before
"In code")
- 2 or 3 examples, each starting `<p><b>Example N: short title.</b> one-line setup</p>`, then a
  small table, `<div class="formula">`, steps, a code snippet or a playground, then a one-line
  answer. Go from easy to interview-style. Each uses different numbers or a different situation
  from the main example. Work every number out and check it (run it in Python or Node).

**Hinglish notes**
- 2 to 4 per lesson: `<div class="desi"><b>Hinglish mein</b> ...</div>`. One right after the
  "In one line" lede, one or two inside the main sections (after the hardest idea). Not inside
  side sections.
- Each is 1 to 3 short sentences, at most 50 words, and repeats the nearby idea in conversational
  Hinglish (Hindi in Roman letters mixed with English). No new facts. No Devanagari.
- Technical words stay in English (API, token, server, index, request). Simple, polite,
  spoken style with "hum" and "aap" or neutral phrasing; no slang. Examples:
  - "Open-book exam jaisa socho. Poori book nahi padhte, index dekh ke 2-3 sahi pages kholte hain.
    RAG bhi yahi karta hai: pehle matching chunks dhoondo, phir sirf wahi model ko do."
  - "Browser server se kuch maangta hai, isse request kehte hain. Server jo wapas bhejta hai, woh
    response hai. 200 ka matlab sab theek, 404 ka matlab woh cheez mili hi nahi."
- The reader can hide all Hinglish notes with the "Hin" button in the top bar, so the English
  text must still make sense without them.

**Size**
- Side sections stay small: Real-life picture 100 words, Common mistakes 110 (with the memory
  hook), Where ... use this 100, Interview angle 150 (220 for the senior track). They are folded
  on screen.
- Cut padding and repetition so the new examples and scenario do not make the page longer to read.
  Prose (outside code, tables, diagrams and playgrounds) should not grow overall.
