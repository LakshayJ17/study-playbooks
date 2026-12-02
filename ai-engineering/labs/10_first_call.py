"""Lab 10 · Your first model API call

What it shows: sends one request in the Messages API format, then prints every part of the
    reply: the content blocks, the text, the stop reason, the token counts and what the same
    call would cost on a paid API. Free by default (a model on your laptop); add --claude for Claude.
Run it:  python3 10_first_call.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
from llm import (CLAUDE_MODEL, LOCAL_MODEL, PRICES, USE_CLAUDE, API_ERRORS,
                 claude_cost, prompt_tokens, create, describe, explain_error, make_client, text_of)

# What each stop_reason means, in plain words
STOP_MEANING = {
    "end_turn": "the model finished its answer normally",
    "max_tokens": "it hit the max_tokens ceiling, so the answer is cut off",
    "refusal": "the model declined to answer",
    "tool_use": "the model wants to use a tool (lesson Tool Use)",
}


def dollars(x):
    """0.0108 -> '$0.0108': up to 6 decimals, without trailing zeros."""
    return "$" + f"{x:.6f}".rstrip("0").rstrip(".")


client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)

question = "In two short sentences, what is an API? I am a new graduate."
print("Step 1: send one request")
print(" ", describe())
print("  question:", question)

try:
    # The request has the same shape for both. On its own, the free call is simply:
    #   client.messages.create(model=MODEL, max_tokens=..., system=..., messages=[...])
    # With --claude, create() also asks for low effort and adds the safety net (see llm.py).
    response = create(
        client,
        max_tokens=16000,      # a ceiling, not a target: a paid API bills only the tokens produced
        system="You are a patient teacher. Use plain words and no jargon.",
        messages=[{"role": "user", "content": question}],
    )
except API_ERRORS as e:
    explain_error(e)

print()
n = len(response.content)
print(f"Step 2: the reply is a list of {n} content block{'' if n == 1 else 's'}")
for i, block in enumerate(response.content):
    if block.type == "thinking":
        print(f"  block {i}: thinking   ({len(block.thinking)} characters of reasoning shown)")
    elif block.type == "text":
        print(f"  block {i}: text       ({len(block.text)} characters)")
    else:
        print(f"  block {i}: {block.type}")

# Never read content[0].text: on many models block 0 is a thinking block. Join every text block.
text = text_of(response)
print()
print("Step 3: the answer (all text blocks joined)")
print(" ", text)

print()
print("Step 4: why it stopped, and who answered")
print("  stop_reason:", response.stop_reason, "=", STOP_MEANING.get(response.stop_reason, "see the lesson"))
print("  model that answered:", response.model)

used_in, used_out = prompt_tokens(response.usage), response.usage.output_tokens
price_in, price_out = PRICES[CLAUDE_MODEL]
print()
print("Step 5: the bill for this call")
print("  input tokens: ", used_in)
print("  output tokens:", used_out)
if not USE_CLAUDE:
    import llm as _llm
    if _llm.PROVIDER == "ollama":
        print(f"  cost: $0 on your laptop. {LOCAL_MODEL} runs free on your own computer.")
    else:
        print(f"  cost: $0 on the free tier of {_llm.PROVIDER} (it has daily limits).")
label = "cost of this call" if USE_CLAUDE else f"the same tokens on {CLAUDE_MODEL}"
print(f"  {label}: {used_in} x ${price_in:g}/1M + {used_out} x ${price_out:g}/1M = {dollars(claude_cost(used_in, used_out))}")

print()
print("Step 6: the lesson's example, 1,200 input + 300 output tokens, on each paid model")
for model in PRICES:
    print(f"  {model:<18} {dollars(claude_cost(1200, 300, model))}")

# A chat sends the whole history every turn: system 200 tokens, questions 50, replies 150
print()
print("Step 7: a 5-turn chat (system 200, each question 50, each reply 150 tokens)")
system_tokens, question_tokens, reply_tokens = 200, 50, 150
total_in = total_out = 0
for turn in range(1, 6):
    sent = system_tokens + (turn - 1) * (question_tokens + reply_tokens) + question_tokens
    total_in += sent
    total_out += reply_tokens
    print(f"  turn {turn}: {sent} input tokens")
print(f"  total: {total_in} input + {total_out} output = {dollars(claude_cost(total_in, total_out))} on {CLAUDE_MODEL}")
