"""Lab 12 · Vague prompt versus specific prompt

What it shows: runs a vague prompt and a specific prompt over the same three student
    complaints, prints the replies side by side with their token counts, then tests both
    prompts with a simple format check, the way you would test code. Free by default on a
    local model; add --claude to use Claude.
Run it:  python3 12_prompt_compare.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import itertools
import textwrap

from llm import API_ERRORS, cost_note, create, describe, explain_error, make_client, text_of

COMPLAINTS = [   # made-up examples
    "The hostel Wi-Fi drops every night after 10 pm, right when we study. Three of us have "
    "told the warden twice this month and nothing has changed.",
    "The library closes at 6 pm even in exam week. Many of us come by bus after evening "
    "classes, so we cannot use it at all.",
    "My fee receipt shows 2,000 rupees more than I paid on 3 March. The accounts office told "
    "me to email them, but nobody has replied for two weeks.",
]

# Version A: how most people start
VAGUE_SYSTEM = "You are a helpful assistant."
VAGUE = "Summarise this: {complaint}"

# Version B: role and reason in the system prompt, the document first in tags, then
# the instructions and the exact output format last
SPECIFIC_SYSTEM = ("You sort student complaints for a college welfare office. The staff read your "
                   "summaries on their phones between classes, so keep them short and plain.")
SPECIFIC = """<complaint>
{complaint}
</complaint>

Summarise the complaint above for the welfare office.
Reply in exactly this format, three lines and nothing else:
Topic: one of hostel, library, fees, transport, other
Urgency: low, medium or high (high if it stops the student studying or costs them money)
Summary: one sentence of at most 20 words saying what the student wants fixed"""
TOPICS = {"hostel", "library", "fees", "transport", "other"}

client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)


def ask(system, prompt):
    """One model call. Returns (text, input tokens, output tokens)."""
    try:
        # With --claude, create() also asks for low effort and adds the safety net (see llm.py)
        response = create(client, max_tokens=16000, system=system,
                          messages=[{"role": "user", "content": prompt}])
    except API_ERRORS as e:
        explain_error(e)
    # Ollama reports the start of the prompt it reused from the last call apart; add it back
    used_in = response.usage.input_tokens + (response.usage.cache_read_input_tokens or 0)
    return text_of(response), used_in, response.usage.output_tokens


def follows_format(text):
    """The test: exactly three lines, Topic / Urgency / Summary, and a topic from our list."""
    lines = [line.strip() for line in text.strip().splitlines() if line.strip()]
    return (len(lines) == 3 and lines[0].startswith("Topic:") and lines[1].startswith("Urgency:")
            and lines[2].startswith("Summary:") and lines[0][6:].strip().lower() in TOPICS)


def side_by_side(left, right, width=36):
    """Print two texts in two columns, wrapping each line to the column width."""
    wrap = lambda t: [w for line in t.splitlines() for w in (textwrap.wrap(line, width) or [""])]
    for a, b in itertools.zip_longest(wrap(left), wrap(right), fillvalue=""):
        print(f"  {a:<{width}} | {b}")


totals = {"vague": [0, 0, 0], "specific": [0, 0, 0]}   # input tokens, output tokens, format passes
print(describe())
print("Step 1: the same three complaints go through both prompts")
for n, complaint in enumerate(COMPLAINTS, start=1):
    print(f"\nComplaint {n}: {complaint[:60]}...")
    results = {}
    for name, system, template in (("vague", VAGUE_SYSTEM, VAGUE), ("specific", SPECIFIC_SYSTEM, SPECIFIC)):
        text, used_in, used_out = ask(system, template.format(complaint=complaint))
        results[name] = (text, used_in, used_out)
        totals[name][0] += used_in
        totals[name][1] += used_out
        totals[name][2] += follows_format(text)
    side_by_side("Vague prompt", "Specific prompt")
    side_by_side("-" * 36, "-" * 36)
    side_by_side(results["vague"][0], results["specific"][0])
    labels = [f"{r[1]} in + {r[2]} out tokens" for r in (results["vague"], results["specific"])]
    side_by_side(*labels)

print("\nStep 2: totals over the three complaints, and the format test")
print(f"  {'':<16}{'vague':>12}{'specific':>12}")
for row, i in (("input tokens", 0), ("output tokens", 1)):
    print(f"  {row:<16}{totals['vague'][i]:>12}{totals['specific'][i]:>12}")
print(f"  {'format check':<16}{'%d of 3' % totals['vague'][2]:>12}{'%d of 3' % totals['specific'][2]:>12}")
for name in ("vague", "specific"):
    print(f"  {name + ':':<10}{cost_note(totals[name][0], totals[name][1])}")
print("\nThe specific prompt sends more input tokens, but only a reply in a fixed shape can be")
print("checked by code and passed to the next step. Change a prompt, run this again, compare.")
