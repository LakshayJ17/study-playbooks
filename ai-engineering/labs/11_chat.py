"""Lab 11 · A chat in your terminal

What it shows: a multi-turn chat that streams each reply as it is written, keeps the whole
    history (the model remembers nothing between calls) and prints the tokens and cost of
    every turn. Free by default on a local model; add --claude to use Claude.
Run it:  python3 11_chat.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
from llm import API_ERRORS, USE_CLAUDE, cost_note, describe, explain_error, make_client, stream

SYSTEM = "You are a friendly study buddy for a new graduate learning AI engineering. Keep answers short."
LOCAL_WINDOW = 4096   # Ollama's default context window, in tokens: history + answer must fit inside it

client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)

history = []        # every message so far. The whole list is sent on every turn.
turn = total_in = total_out = 0
warned = False      # the note about the local window is printed only once
print(describe())
print("Chat with the model. Type quit (or press Ctrl+D) to stop.")

while True:
    try:
        user_text = input("\nYou: ").strip()
    except EOFError:            # the input ended: Ctrl+D, or the end of a test file
        user_text = "quit"
    if user_text.lower() in ("quit", "exit"):
        break
    if not user_text:
        continue

    turn += 1
    history.append({"role": "user", "content": user_text})
    print("Assistant: ", end="", flush=True)
    try:
        # stream() is create() piece by piece. With --claude it also adds low effort and the
        # safety net (see llm.py). messages is the whole conversation, every time.
        with stream(client, max_tokens=16000, system=SYSTEM, messages=history) as answer:
            for piece in answer.text_stream:     # print each piece of text the moment it arrives
                print(piece, end="", flush=True)
            reply = answer.get_final_message()   # the complete reply, with token counts
    except API_ERRORS as e:
        print()
        explain_error(e)

    # Keep the whole reply (every block), not only the words: an API wants earlier turns
    # sent back exactly as they came. On Claude that includes the thinking block.
    history.append({"role": "assistant", "content": reply.content})

    # Ollama reuses its work on the start of the prompt when it matches the last call, and
    # reports those tokens apart, as cache_read_input_tokens. Add them to get the whole prompt.
    # (These labs do not ask Claude to cache, so on Claude that number is 0.)
    used_in = reply.usage.input_tokens + (reply.usage.cache_read_input_tokens or 0)
    used_out = reply.usage.output_tokens
    total_in += used_in
    total_out += used_out
    print()
    print(f"  [turn {turn}: messages sent {len(history) - 1}, tokens {used_in} in + {used_out} out]")
    print(f"  [{cost_note(used_in, used_out)}]")
    if reply.stop_reason == "max_tokens":
        print("  (The reply was cut off at max_tokens.)")
    if not USE_CLAUDE and used_in + used_out > LOCAL_WINDOW * 3 // 4 and not warned:
        warned = True   # Claude's window is 1M tokens; a local model's is far smaller, so long chats reach it
        print(f"  (Close to the local model's {LOCAL_WINDOW}-token window: the oldest messages may soon be dropped.)")

print(f"\nGoodbye. {turn} turns, {len(history)} messages in the history.")
print(f"Whole chat: {total_in} tokens in + {total_out} out, {cost_note(total_in, total_out)}")
