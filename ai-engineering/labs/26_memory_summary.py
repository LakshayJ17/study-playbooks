"""Lab 26 · Chat memory with a running summary

What it shows: a chat that keeps a token budget for its history. When the history grows past
    the budget, older turns are folded into a short summary written by the model, and only the
    last 2 turns stay word for word. Part 1 does the lesson's sum; part 2 runs a real chat.
Run it:  python3 26_memory_summary.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
from llm import API_ERRORS, cost_note, create, describe, explain_error, make_client, prompt_tokens, text_of

KEEP_LAST = 2   # turns kept word for word; everything older goes into the summary


def simulate(turns, turn_tokens, budget, summary_tokens):
    """Part 1: history size after each turn, with and without summaries. Pure arithmetic."""
    plain = summarised = 0
    kept = []            # sizes of the turns kept word for word
    has_summary = False
    rows = []
    for turn in range(1, turns + 1):
        plain += turn_tokens
        kept.append(turn_tokens)
        size = (summary_tokens if has_summary else 0) + sum(kept)
        folded = size > budget
        if folded:       # fold all but the last KEEP_LAST turns into one summary
            kept = kept[-KEEP_LAST:]
            has_summary = True
            size = summary_tokens + sum(kept)
        summarised += size
        rows.append((turn, turn * turn_tokens, size, folded))
    return rows, plain, summarised


print("Part 1: budget 400 tokens, each turn 120 tokens, a summary is 60 tokens")
rows, _, _ = simulate(turns=8, turn_tokens=120, budget=400, summary_tokens=60)
for turn, without, with_summary, folded in rows:
    note = "  <- over 400: older turns folded into the summary" if folded else ""
    print(f"Turn {turn}: without summary {without:>4} tokens | with summary {with_summary:>3} tokens{note}")
sent_plain = sum(row[1] for row in rows)
sent_summary = sum(row[2] for row in rows)
print(f"History re-sent over 8 turns: {sent_plain:,} without vs {sent_summary:,} with summaries")

# Part 2: a real chat. The user's lines are fixed so every run is comparable.
BUDGET = 150   # small on purpose, so the summary happens within 5 turns
USER_TURNS = [
    "Hi, I am Asha. I run registrations for our college fest, TechUtsav, on 14 February.",
    "The entry fee is Rs 200 and we expect about 600 students.",
    "Suggest two ways to make the registration queue shorter.",
    "Write a two-line WhatsApp message asking volunteers to come at 8 am.",
    "Quick check: what is the entry fee and the date of the fest?",
]
BASE_SYSTEM = "You are a helpful assistant for a college fest team. Answer in at most 40 words."


def estimate_tokens(text):
    return len(text) // 4 + 1   # about 4 characters per token in English: good enough for a budget


def history_tokens(summary, history):
    return estimate_tokens(summary) + sum(estimate_tokens(message["content"]) for message in history)


client = make_client()
total_in = total_out = 0


def call(system, messages):
    global total_in, total_out
    try:
        response = create(client, max_tokens=16000, system=system, messages=messages)
    except API_ERRORS as e:
        explain_error(e)
    total_in += prompt_tokens(response.usage)
    total_out += response.usage.output_tokens
    return text_of(response).strip()


print()
print(describe())
print(f"Part 2: a chat with a history budget of {BUDGET} tokens (estimated as characters / 4)")
summary = ""     # the long-ago part of the chat, in a few sentences
history = []     # the recent part, word for word: user, assistant, user, assistant...
for turn, question in enumerate(USER_TURNS, start=1):
    history.append({"role": "user", "content": question})
    # The summary goes in the system prompt, so the messages still alternate user/assistant.
    system = BASE_SYSTEM + (f"\nSummary of the earlier conversation: {summary}" if summary else "")
    answer = call(system, history)
    history.append({"role": "assistant", "content": answer})
    print(f"Turn {turn}: you: {question}")
    print(f"  assistant: {answer}")
    size = history_tokens(summary, history)
    print(f"  history now about {size} tokens ({len(history)} messages, summary {estimate_tokens(summary) if summary else 0} tokens)")
    if size > BUDGET and len(history) > 2 * KEEP_LAST:
        old, history = history[:-2 * KEEP_LAST], history[-2 * KEEP_LAST:]
        transcript = "\n".join(f"{message['role']}: {message['content']}" for message in old)
        summary = call("Summarise this chat in at most 60 words. Keep names, numbers, dates and decisions.",
                       [{"role": "user", "content": f"Earlier summary: {summary or 'none'}\n{transcript}"}])
        print(f"  over budget: folded {len(old)} old messages into the summary")
        print(f"  summary: {summary}")
        print(f"  history after folding: about {history_tokens(summary, history)} tokens")

print()
print(f"Total: {total_in} input tokens, {total_out} output tokens")
print(f"  {cost_note(total_in, total_out)}")
