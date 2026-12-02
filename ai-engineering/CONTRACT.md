# Content contract: AI Engineering Playbook

Read this before writing anything. The model to copy is the finished lesson
`src/lessons/vectors/` together with `labs/01_vectors.py` and `labs/tests/01_vectors.expect`.

## 1. The reader

The reader is a fresher: a new graduate who knows basic Python and Java and has done DSA practice.
They know nothing about machine learning or LLMs. They get headaches from busy, loud pages, and they
learn best **slowly, with small real numbers first**, then a picture, then the general rule, then code.

Write for them:
- Short sentences. Plain words. Define every new term the first time, in **bold**.
- **Numbers before formulas.** Work a tiny example fully by hand (3 or 4 values), showing every
  multiplication, *then* state the general rule.
- One idea per paragraph. No hype ("revolutionary", "powerful", "game-changer"), no emoji, no
  exclamation marks, no rhetorical questions as headings.
- British/Indian spelling (maths, practise as a verb, normalise, behaviour). "1 lakh (100,000)" is fine.
- Be honest. Do not invent statistics, benchmark scores, salaries, dates or quotes. Say "often",
  "usually" or "for example" instead of a made-up number. Every number in a worked example must be
  correct; the lab prints the same numbers and the test checks them.
- Today is November 2026. Do not describe anything as "new" or "latest".

## 2. Files

```
src/lessons/<id>/meta.json     lesson metadata (section 3)
src/lessons/<id>/lesson.html   lesson body (section 4)
src/lessons/<id>/tracer.js     optional step-by-step player (section 5)
labs/NN_name.py                runnable lab (section 6)
labs/tests/NN_name.expect      expected output lines for the lab test
labs/tests/NN_name.stdin       optional: text typed into an interactive lab during the test
labs/data/...                  small data files labs read (plain text or JSON)
src/data/glossary.json         [{"term", "def", "see"?: lesson id}]
src/data/interview.json        [{"topic", "q", "a"}]
```

## 3. meta.json

```json
{
  "id": "vectors",                      // same as the folder name
  "title": "Vectors and Similarity",    // Title Case, short
  "part": "maths",                      // start | maths | llms | build | agents | ship
  "order": 30,                          // from the curriculum table below
  "minutes": 40,                        // honest reading + player time, not counting labs
  "short": "One sentence shown under the title.",
  "labs": ["01_vectors"],               // lab ids (file names without .py); [] if none
  "revise": {
    "idea": "The key idea in one or two sentences, for the Quick revision page.",
    "remember": "One concrete thing to remember, ideally with the lesson's numbers."
  },
  "quiz": [ {"q": "Question?", "a": "Short answer, may use <b> and <code>."} ]   // 8 to 10 items, about half interview-style
}
```
Quiz questions should mostly be small calculations or "why" questions, not definitions to recite.

## 4. lesson.html

A sequence of `<section class="part">` blocks, each starting with `<h3>`. The page adds the title,
the "Check yourself" quiz, the "Try it yourself" lab list and the next/previous links, so do not
write those. Never use `<h1>`, `<h2>`, `<script>`, inline `style="..."` or `onclick`.

Use these sections in this order (skip one only if it truly does not fit):
1. **In one line** — `<p class="lede">`.
2. **Real-life picture** — an everyday analogy. Add an inline SVG diagram when it helps (see below).
3. **With real numbers** — the fully worked tiny example. Use `<div class="formula">` for working
   (monospace, keeps line breaks) and `<table class="mini">` for tables.
4. **See it move** — `<div data-tracer="<tracer id>"></div>` with one sentence suggesting inputs to try.
5. One or two topic sections (for example "How it works", "Why ...", "The trade-off").
6. **In code** — one sentence, then `<div data-lab="NN_name"></div>`, then one or two sentences on
   what real projects use instead (numpy, a library, a hosted service).
7. **Where AI engineers use this** — concrete uses, linking to other lessons.
8. **Common mistakes** — `<ul class="traps">` with `<li><b>Name.</b> explanation</li>`, then
   `<div class="callout note"><b>Memory hook</b> "one catchy line"</div>`.

Building blocks you may use (all styled already):
- `<p>`, `<ul>`, `<ol>`, `<ol class="steps">` (numbered steps), `<b>`, `<i>`, `<code>`, `<sup>`, `<sub>`
- `<div class="formula">...</div>` worked maths, line breaks kept
- `<table class="mini">` with `<tr><th>` header row
- `<div class="callout note">`, `<div class="callout tip">`, `<div class="callout warn">`, each starting with `<b>Title</b>`
- `<p class="why">` a one-paragraph aside with a soft left rule
- `<ul class="clues"><li><span class="clue">...</span><span class="tech">...</span></li></ul>` a "when you see X → do Y" list
- `<pre data-snip="bash">pip install openai</pre>` a short copyable snippet (bash, python, json).
  Python snippets over 5 lines must come from a lab via `data-lab` instead, so they are tested.
- Links: `<a href="#lesson-<id>">`, `<a href="#lab-<id>">`, or the pages `#roadmap #setup #labs
  #glossary #revision #interview #sources`. External links use full `https://` URLs; only link to
  well-known stable pages you are sure exist.

**SVG diagrams.** Inline `<svg viewBox="0 0 W H" width="100%" role="img" aria-label="what it shows">`,
W at most 640. Use only these classes so light and dark themes both work: `d-box` (plain box), `d-hl`
(blue highlight box), `d-amber`, `d-ok` (green), `d-bad` (red), `d-text` (14px text), `d-muted`
(12px grey text), `d-line` (grey line), `d-arrow` (blue line). No other colours, no fonts, no
gradients. Keep text inside the viewBox and avoid overlapping labels; leave 10px margins.
Calm: few boxes, thin lines, lots of space.

## 5. tracer.js (the "See it move" player)

```js
TRACE.register('<tracer id>', {
  inputs: [ { id: 'a', label: 'Vector a (numbers)', value: '9 1 2' } ],   // type: 'textarea' for multi-line
  run(inp, T) { ...; return frames; }
});
```
`T` helpers: `T.num(s, name)`, `T.nums(s, name)` (decimals allowed), `T.int`, `T.ints`, `T.words`,
`T.str`, `T.lines`, `T.check(cond, friendlyMessage)`, `T.r(x, d=3)` rounds for display, `T.range(n)`,
`T.clone`. Bad input must raise a friendly message through `T.check` or the parsers, never crash.
Put size limits in `T.check` so the steps stay readable.

Each frame is an object with only these fields:
- `note` (required) one or two plain sentences saying what happens in this step; may use `<b>`.
- `arrays`: `[{label, values, cls: {index: c}, ptrs: {index: 'i'}, idx: false}]` boxes in a row.
- `bars`: `{label, max, items: [{k, v, show, cls}]}` horizontal bars, e.g. probabilities; `v` is a
  finite number, `show` the text printed at the end of the bar.
- `table`: `{title, rowLabels, colLabels, cells: [[...]], cls: {'r,c': c}}`.
- `msgs`: `[{role: 'user'|'assistant'|'tool'|'system', title, text, cls}]` a conversation (for API,
  tool and agent loops); `msgsLabel` optional heading.
- `vars`: `{name: value}` small labelled values.
- `done: true` on the last frame only, with `result` (short text) and optional `resultLabel`.
Highlight classes `c`: `cur` (looking at now, amber), `win` (current best, blue), `ok` (green),
`bad` (red), `dim` (faded), `ans` (final answer), `cmp` (dashed outline).

Rules: the sample input gives 5 to 40 frames (60 is the hard limit). Round every shown decimal with
`T.r`. Use the **same sample numbers as the lesson's worked example**, and the result must match the
lab. Notes teach: say *why*, not only *what*.

## 6. Labs

A lab is one self-contained Python file in `labs/`, named `NN_short_name.py` (NN from the table
below). No shared helper module: every file can be copied and run on its own. It starts with this
short header (the website reads it; there is no docstring):

```python
# Lab NN · Title in a few words
# What: one sentence saying what the lab shows.
# Run: python3 NN_short_name.py "optional argument"        (only when the command is not just the file)
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-<lesson id>
```
`tools/build.py` takes the title from line 1, the one-liner from `# What:`, the command from
`# Run:` (default `python3 <file>`), and treats a file as a **model lab** when it has a top-level
`from openai import` line (otherwise it is a Python-only lab).

Style (the reader asked for clean files):
- Minimal comments: only where a line is genuinely not obvious (a security reason, a non-obvious
  number). No step-by-step narration comments, no docstrings on small functions.
- Meaningful names (`question`, `reply`, `tool_calls`), never a/b/x.
- Standard library only for offline labs (no numpy). No imports between labs.
- Short: aim for 20 to 60 lines, at most about 110. Print only what teaches: the question, the
  answer, and the one thing the lab is about. No cost tables or long step lists.
- Deterministic: use `random.seed(...)` if you use randomness. Read data with
  `pathlib.Path(__file__).parent / "data" / ...`.
- Interactive labs must also work when stdin ends (catch `EOFError`) and must have a `.stdin` test file.
- Write `labs/tests/NN_short_name.expect`: 4 to 10 lines that must appear in the output, chosen so a
  wrong calculation fails the test.

**Model labs use the standard `openai` library against a free OpenAI-compatible service**
(Groq by default; Gemini, OpenRouter or Ollama by changing three settings). Every model lab
starts with exactly these lines after the header and its other imports:

```python
import os
import sys

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")
```
Then call the API directly and catch errors in one line:
```python
try:
    reply = client.chat.completions.create(model=MODEL, messages=[{"role": "user", "content": question}])
except APIError as error:   # wrong key, free limit used up, unknown model, no internet
    sys.exit(f"AI service problem: {error.message} (see the Set up page)")
answer = reply.choices[0].message.content
```
- Read `reply.choices[0].message.content`, `reply.choices[0].finish_reason` (`stop`, `length`,
  `tool_calls`) and `reply.usage.prompt_tokens` / `completion_tokens`.
- System prompt: a `{"role": "system", ...}` message first in `messages`.
- Tools: `{"type": "function", "function": {"name", "description", "parameters": <JSON Schema>}}`.
  Loop while `message.tool_calls`: append `{"role": "assistant", "content": message.content,
  "tool_calls": [call.model_dump() for call in message.tool_calls]}`, then one
  `{"role": "tool", "tool_call_id": call.id, "content": "..."}` per call; arguments come as a JSON
  string (`json.loads(call.function.arguments)`). Always keep a step limit.
- JSON: `response_format={"type": "json_object"}` with the schema in the system prompt (the word
  JSON must appear in the messages), then `json.loads` and check the fields in Python.
- Streaming: `stream=True`, then `for chunk in stream:` and `chunk.choices[0].delta.content`
  (check `chunk.choices` is not empty and the piece is not None).
- Do not send provider-specific fields. The key is read from the environment or `.env`; never
  print it, never put it in code. `labs/.env.example` and `labs/.gitignore` (with `.env`) ship
  with the labs.

Model labs are tested against `tools/mock_openai.py` (no key, no cost, never the local Ollama);
read its docstring to know what the fake replies look like, and write the `.expect` lines about
your own printed labels and the mock's text (for example `(mock reply)`, `finish_reason: stop`).

## 7. Checks to run before you finish

```
python3 tools/build.py --check                     # metadata, links, data-lab and data-tracer references
node tools/test_tracers.js <tracer id>             # player frames
python3 tools/test_labs.py <lab id>                # offline labs
python3 tools/test_labs.py --python "$AI_LABS_PYTHON" <lab id>   # model labs (a venv with openai and python-dotenv)
```
`build.py --check` warns about links to lessons that other people are still writing; those are fine
if the id is in the curriculum table. Everything else must be clean.

## 8. Curriculum (ids, order, labs)

| order | id | part | title | labs |
|---|---|---|---|---|
| 10 | ai-engineering | start | What AI Engineering Is | — |
| 20 | python-toolkit | start | Your Python Toolkit for AI | 00_check_setup |
| 30 | vectors | maths | Vectors and Similarity | 01_vectors |
| 40 | softmax | maths | From Scores to Probabilities | 02_softmax |
| 50 | gradient-descent | maths | How a Model Learns | 03_gradient_descent |
| 60 | ml-basics | maths | Machine Learning Basics | 04_knn_and_metrics |
| 70 | neural-networks | maths | Neural Networks from One Neuron | 05_tiny_network |
| 80 | tokens | llms | Tokens and Tokenizers | 06_bpe_tokenizer |
| 90 | embeddings | llms | Embeddings: Meaning as Numbers | 07_word_vectors |
| 100 | attention | llms | Attention and the Transformer | 08_attention |
| 110 | generation | llms | How an LLM Writes | 09_tiny_language_model |
| 120 | training-llms | llms | How LLMs Are Trained | — |
| 130 | first-call | build | Your First API Call | 10_first_call, 11_chat |
| 140 | prompting | build | Prompt Engineering | 12_prompt_compare |
| 150 | structured-output | build | Getting JSON You Can Trust | 13_structured_output |
| 160 | tool-use | build | Tool Use | 14_tool_use |
| 170 | rag | build | RAG: Answers from Your Documents | 15_chunking, 16_rag_bot |
| 180 | vector-search | build | Vector Databases and Fast Search | 17_vector_index |
| 190 | agents | build | Agents and Workflows | 18_agent |
| 200 | evals | build | Evals: Proving It Works | 19_eval_harness |
| 210 | fine-tuning | ship | Fine-Tuning and LoRA | 20_lora_math |
| 220 | production | ship | Shipping to Production | 21_cost_and_caching, 22_guardrails |
| 230 | portfolio | ship | Portfolio Projects and the Job Hunt | — |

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
