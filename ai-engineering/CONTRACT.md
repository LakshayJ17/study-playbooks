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
- Today is November 2026. Do not describe anything as "new" or "latest" except the Claude model
  facts in section 6.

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
  "part": "maths",                      // start | maths | llms | build | ship
  "order": 30,                          // from the curriculum table below
  "minutes": 40,                        // honest reading + player time, not counting labs
  "short": "One sentence shown under the title.",
  "labs": ["01_vectors"],               // lab ids (file names without .py); [] if none
  "revise": {
    "idea": "The key idea in one or two sentences, for the Quick revision page.",
    "remember": "One concrete thing to remember, ideally with the lesson's numbers."
  },
  "quiz": [ {"q": "Question?", "a": "Short answer, may use <b> and <code>."} ]   // 3 to 6 items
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
- `<pre data-snip="bash">pip install anthropic</pre>` a short copyable snippet (bash, python, json).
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
below). It starts with exactly this header (the website reads it):

```python
"""Lab NN · Title in a few words

What it shows: one or two sentences.
Run it:  python3 NN_short_name.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
```
Model labs use `Needs:   the anthropic package and Ollama with qwen2.5:7b, both free (see the Set up page)`.

- Standard library only for offline labs (no numpy). No imports between labs.
- Under 170 lines; aim for 60 to 120. Plain, beginner-readable code with comments that explain *why*.
- Print the working step by step ("Step 1: ..."), with the same numbers as the lesson.
- Deterministic: use `random.seed(...)` if you use randomness. Read data with
  `pathlib.Path(__file__).parent / "data" / ...`.
- Interactive labs must also work when stdin ends (catch `EOFError`) and must have a `.stdin` test file.
- Write `labs/tests/NN_short_name.expect`: 4 to 10 lines that must appear in the output, chosen so a
  wrong calculation fails the test.

**Model labs are free by default.** They talk to a model on the reader's laptop through Ollama,
which accepts the same Messages API format as Claude. Adding `--claude` sends the same requests to
Claude (paid, needs a key). `labs/llm.py` hides the difference; every model lab uses it:

```python
from llm import API_ERRORS, create, describe, explain_error, make_client, text_of, cost_note

client = make_client()          # free: Ollama on this laptop; with --claude: the Claude API
print(describe())               # says which model this run uses
try:
    response = create(client, max_tokens=16000, system="...", messages=[{"role": "user", "content": "..."}])
except API_ERRORS as e:
    explain_error(e)            # one friendly sentence: Ollama not running, model not pulled, bad key...
text = text_of(response)        # joins the text blocks
print(cost_note(response.usage.input_tokens, response.usage.output_tokens))   # $0 locally, plus the Claude price
```
`create()` / `stream()` add `output_config={"effort": "low"}` and the fallback safety net
(`betas=["server-side-fallback-2026-07-01"], fallbacks="default"`) only on the Claude path.
Locally, Ollama ignores `output_config.format` (no guaranteed JSON) and `cache_control` (no prompt
caching) and has no `count_tokens`; its default context window is 4,096 tokens.

Facts about the API that labs and lessons must respect (current Claude models, November 2026):
- Model IDs and prices per million tokens (input / output): `claude-opus-5-5` $4 / $20 (default),
  `claude-sonnet-5-5` $2 / $10, `claude-haiku-5-5` $0.10 / $0.50, `claude-fable-5-2` $8 / $40.
  Context window 1M tokens for these. Use only these exact IDs.
- `response.content` is a list of blocks. On Opus 5.5 thinking is always on, so the first block is
  usually a `thinking` block with empty text. **Never read `content[0].text`**; join the text blocks.
- `temperature`, `top_p` and `top_k` are rejected on current models. Teach temperature as an idea
  (lesson "generation"), but never send it.
- No assistant "prefill" (the last message must not be an assistant message). No `budget_tokens`,
  no `thinking: {"type": "disabled"}`. Control depth with `output_config={"effort": "low" | "medium" | "high"}`.
- `tool_choice` `{"type": "any"}` or `{"type": "tool"}` is rejected on Opus 5.5: use the default
  (auto) and ask for the tool in the prompt.
- `stop_reason` is one of `end_turn`, `max_tokens`, `tool_use`, `refusal`, `pause_turn`, `stop_sequence`.
- Structured output: `client.beta.messages.parse(..., output_format=SomePydanticModel, betas=[...], fallbacks="default")`
  then `response.parsed_output`, or `output_config={"format": {"type": "json_schema", "schema": {...}}}`.
- Tool loop: append `{"role": "assistant", "content": response.content}`, run each `tool_use` block,
  send all results back in **one** user message of `{"type": "tool_result", "tool_use_id": block.id,
  "content": "..."}` blocks; loop while `stop_reason == "tool_use"`.
- `response.usage.input_tokens` / `.output_tokens` give the bill; print the cost of each call.
- Catch `anthropic.AuthenticationError` (print: set your key, see the Set up page),
  `anthropic.APIConnectionError` (check the internet) and `anthropic.RateLimitError`, then exit
  with a friendly message instead of a traceback.
- The key is read from the environment. Never print it, never put it in code.

Model labs are tested against `tools/mock_claude.py` in both modes (no key, no cost), and with
`tools/test_labs.py --live` against the real local model; read the mock's docstring to know
what the fake replies look like, and write the `.expect` lines about your own printed labels and the
mock's text (for example `stop_reason: end_turn`, `(mock reply)`), not about real Claude wording.

## 7. Checks to run before you finish

```
python3 tools/build.py --check                     # metadata, links, data-lab and data-tracer references
node tools/test_tracers.js <tracer id>             # player frames
python3 tools/test_labs.py <lab id>                # offline labs
python3 tools/test_labs.py --python "$AI_LABS_PYTHON" <lab id>   # model labs (a venv with anthropic)
python3 tools/test_labs.py --python "$AI_LABS_PYTHON" --live <lab id>   # the same on the real local model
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
