"""Lab 21 · Cost at scale and prompt caching

What it shows: works out a day's bill for 1,000 users on each Claude model and what caching
    saves, then sends the same long fixed system prompt twice. Free by default (a model on your
    laptop): it times both calls and prices them on Claude with and without caching. With
    --claude it uses real prompt caching and prints the cache numbers from the API.
Run it:  python3 21_cost_and_caching.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import time

from llm import prompt_tokens, CLAUDE_MODEL, PRICES, USE_CLAUDE, API_ERRORS, create, describe, explain_error, make_client, text_of

CACHE_WRITE = 1.25  # writing the 5-minute cache costs 1.25 x the normal input price
# Reading the cache costs about 0.1 x the input price on most models; some list lower prices.
CACHE_READ_PRICE = {"claude-opus-5-5": 0.20, "claude-sonnet-5-5": 0.10, "claude-fable-5-2": 0.20}


def dollars(tokens, price_per_million):
    return tokens / 1_000_000 * price_per_million


print(describe())
print()

# 1. Cost at scale, before writing any code that calls the API
users, per_user, tok_in, tok_out = 1000, 20, 1500, 300
msgs = users * per_user
print(f"Step 1: {users:,} users x {per_user} messages = {msgs:,} messages a day")
print(f"  input  = {msgs:,} x {tok_in:,} = {msgs * tok_in:,} tokens a day")
print(f"  output = {msgs:,} x {tok_out} = {msgs * tok_out:,} tokens a day")
for model, (p_in, p_out) in sorted(PRICES.items(), key=lambda kv: kv[1]):   # cheapest first
    a, b = dollars(msgs * tok_in, p_in), dollars(msgs * tok_out, p_out)
    day = a + b
    print(f"  {model:<18} ${a:,.2f} + ${b:,.2f} = ${day:,.2f} a day, ${day * 30:,.0f} a month")
print()

# 2. What caching saves, with the lesson's numbers: a 10,000-token fixed prefix, 10 requests
p_in, p_out = PRICES[CLAUDE_MODEL]
p_read = CACHE_READ_PRICE.get(CLAUDE_MODEL, 0.1 * p_in)
prefix, n = 10_000, 10
plain = n * dollars(prefix, p_in)
cached = dollars(prefix, p_in * CACHE_WRITE) + (n - 1) * dollars(prefix, p_read)
print(f"Step 2: a {prefix:,}-token fixed prefix sent {n} times on {CLAUDE_MODEL}")
print(f"  without cache: {n} x {prefix:,} x ${p_in:.2f} per million = ${plain:.3f}")
print(f"  with cache: 1 write at ${p_in * CACHE_WRITE:.2f} + {n - 1} reads at ${p_read:.2f}"
      f" per million = ${cached:.3f}")
print(f"  saving on the prefix: {(1 - cached / plain) * 100:.0f}%")
print()

# 3. A long fixed system prompt: a fictional college policy, built the same way every time. Free: 5
#    sections, about 2,000 tokens, so prompt and answer fit the local model's 4,096-token window.
#    Claude: all 14 sections, safely above the minimum length caching needs (shorter is not cached).
PLACES = ["library", "hostel", "canteen", "computer lab", "sports ground", "bus service",
          "exam hall", "fees office", "placement cell", "medical room", "auditorium",
          "parking area", "photocopy room", "music room"]
RULES = [
    "Students must show their ID card at the {p}.",
    "The {p} is open from 9 am to 6 pm on working days.",
    "Complaints about the {p} go to the help desk within 7 days.",
    "Lost items found in the {p} are kept for 30 days.",
    "Phones stay on silent inside the {p}.",
    "Food is not allowed in the {p} unless a notice says so.",
    "Visitors to the {p} sign the register at the entrance.",
    "Damage in the {p} is charged at the repair cost.",
    "The {p} closes early on the last working day of each month.",
    "Staff at the {p} can ask anyone to leave for rude behaviour.",
    "Bookings for the {p} open 3 days ahead on the student portal.",
    "Notices about the {p} are posted every Monday.",
    "Each student may bring one guest to the {p} with permission.",
    "First-year students get a tour of the {p} in week one.",
    "Water bottles are welcome in the {p}.",
    "The {p} keeps a first-aid box near the door.",
    "Feedback forms for the {p} are collected at the end of each term.",
    "Group work in the {p} needs a booked slot.",
    "Lights and fans in the {p} must be switched off when leaving.",
    "Rules for the {p} may change; the newest notice wins.",
    "Students with a disability can ask the {p} for extra help.",
    "The {p} follows the college calendar for holidays.",
]
lines = ["You are the help desk assistant for Sunrise College (a fictional college).",
         "Answer in at most 3 sentences, using only the policy below."]
if not USE_CLAUDE:
    # The time of this run goes first, on purpose: a new first line means a new prefix, so an
    # earlier run of this lab cannot speed up call 1. (It is the lesson's "silent cache breaker".)
    lines.insert(0, f"Run started at {time.strftime('%H:%M:%S')}.")
for i, place in enumerate(PLACES if USE_CLAUDE else PLACES[:5], start=1):
    lines.append(f"Section {i}: the {place}.")
    lines += [f"{i}.{j} " + rule.format(p=place) for j, rule in enumerate(RULES, start=1)]
POLICY = "\n".join(lines)
print(f"Step 3: the policy has {len(POLICY.split()):,} words and {len(POLICY):,} characters")
print()

client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)
QUESTIONS = ["How long do I have to complain about the hostel?", "When is the library open?"]


def ask(question):
    """One call: the fixed policy as the system prompt, then the question. Returns (response, seconds)."""
    system = POLICY
    if USE_CLAUDE:
        # The cache mark sits on the fixed policy, so the cached part ends where the questions begin.
        # (A top-level cache_control={"type": "ephemeral"} also exists; it marks the last block,
        # which suits a growing chat but would include the changing question here.)
        system = [{"type": "text", "text": POLICY, "cache_control": {"type": "ephemeral"}}]
    start = time.perf_counter()
    response = create(client, max_tokens=16000,   # a ceiling, not a target
                      system=system, messages=[{"role": "user", "content": question}])
    return response, time.perf_counter() - start


# 4. Free: Ollama has no paid prompt cache, but it keeps its work on the prompt it has just read, so a
#    repeated start is quicker the second time. --claude: real caching, with cache_control on the
#    policy, and the API reports cache_creation_input_tokens and cache_read_input_tokens in usage.
print("Step 4: two different questions, same policy, one right after the other")
try:
    if not USE_CLAUDE:   # a tiny warm-up loads the model into memory, so call 1 does not include that wait
        create(client, max_tokens=50, messages=[{"role": "user", "content": "Say OK."}])
    calls = [ask(question) for question in QUESTIONS]
except API_ERRORS as e:
    explain_error(e)
totals = {"with cache": 0.0, "without cache": 0.0}
for k, (question, (response, seconds)) in enumerate(zip(QUESTIONS, calls), start=1):
    u = response.usage
    print(f"  Call {k}: {question}")
    print(f"    reply: {text_of(response).strip()[:120]}")
    print(f"    time: {seconds:.2f} s   stop_reason: {response.stop_reason}")
    print(f"    input_tokens: {u.input_tokens:,}   output_tokens: {u.output_tokens:,}")
    if USE_CLAUDE:   # real cache numbers from the API
        written, read = u.cache_creation_input_tokens or 0, u.cache_read_input_tokens or 0
        with_cache = (dollars(u.input_tokens, p_in) + dollars(written, p_in * CACHE_WRITE)
                      + dollars(read, p_read) + dollars(u.output_tokens, p_out))
        without = dollars(u.input_tokens + written + read, p_in) + dollars(u.output_tokens, p_out)
        totals["with cache"] += with_cache
        totals["without cache"] += without
        print(f"    request id: {response._request_id}")
        print(f"    cache_creation_input_tokens: {written:,}   cache_read_input_tokens: {read:,}")
        print(f"    cost: ${with_cache:.5f} with the cache, ${without:.5f} without it")
print()

if USE_CLAUDE:
    print(f"Step 5: both calls cost ${totals['with cache']:.5f} with the cache "
          f"and ${totals['without cache']:.5f} without it")
    print("  Call 1 pays a little extra to write the cache; call 2 reads it cheaply.")
    print("  (If call 1 already shows a cache read, the cache was still warm from a recent run.)")
else:
    (r1, t1), (r2, t2) = calls
    print(f"Step 5: call 1 took {t1:.2f} s, call 2 took {t2:.2f} s")
    if 0 < t2 < t1:
        print(f"  Call 2 was {t1 / t2:.1f} times as fast, although both prompts are almost the same size.")
    else:
        print("  This time call 2 was not faster; the laptop may have been busy. Run the lab again.")
    print("  Ollama kept its work on the policy in memory and reused it, because call 2 starts the same")
    print("  way: the same idea as prompt caching, without a bill. Only the new question had to be read.")
    if r2.usage.input_tokens < r1.usage.input_tokens / 2:
        print(f"  That is also why call 2 reports only {r2.usage.input_tokens} input tokens: the reused part is counted apart.")
    print()
    # Price the same two calls on Claude. Call 1 read the whole prompt, so its count is the prompt
    # size; we treat all of it as the fixed prefix (the question adds only about 15 tokens).
    # Claude's tokenizer counts a little differently, so these are estimates.
    size, out = prompt_tokens(r1.usage), r1.usage.output_tokens + r2.usage.output_tokens
    without = dollars(2 * size, p_in) + dollars(out, p_out)
    with_cache = dollars(size, p_in * CACHE_WRITE) + dollars(size, p_read) + dollars(out, p_out)
    print(f"Step 6: the same two calls on {CLAUDE_MODEL}: about {size:,} input tokens each, {out} output in all")
    print(f"  without caching: 2 x {size:,} x ${p_in:.2f} + {out} x ${p_out:.2f} per million = ${without:.5f}")
    print(f"  with caching: {size:,} x ${p_in * CACHE_WRITE:.2f} (write) + {size:,} x ${p_read:.2f} (read)"
          f" + {out} x ${p_out:.2f} per million = ${with_cache:.5f}")
    print(f"  saving: {(1 - with_cache / without) * 100:.0f}%. On a paid API, caching saves money as well as time.")
    print("  Add --claude to see Claude's real cache numbers (it costs a little).")
