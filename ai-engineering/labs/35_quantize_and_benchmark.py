# Lab 35 · Quantize by hand, then benchmark
# What: Turns 5 weights into int8 and int4 by hand (scale, round, de-quantize, error), prints the memory table for 1B to 70B models, then times two real models on a tiny eval set.
# Compare: Groq: a big and a small model (the defaults). Ollama: LLM_MODEL=qwen2.5:7b (int4) and COMPARE_MODEL=qwen2.5:7b-instruct-q8_0 (int8).
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-slm-quantization
import os
import sys
import time

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY, LLM_MODEL and COMPARE_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODELS = [os.environ.get("LLM_MODEL", "openai/gpt-oss-120b"), os.environ.get("COMPARE_MODEL", "openai/gpt-oss-20b")]


def quantize(weights, levels):
    scale = max(abs(weight) for weight in weights) / levels
    codes = [round(weight / scale) for weight in weights]
    return scale, codes


weights = [0.42, -1.30, 0.07, 0.95, -0.58]
print("Part 1: quantize 5 weights")
print("  weights:", weights)
for name, levels in [("int8", 127), ("int4", 7)]:
    scale, codes = quantize(weights, levels)
    restored = [code * scale for code in codes]
    errors = [abs(weight - back) for weight, back in zip(weights, restored)]
    print(f"  {name}: scale = {max(abs(weight) for weight in weights):.2f} / {levels} = {scale:.6f}")
    print(f"    codes    = {codes}")
    print(f"    restored = {[round(back, 4) for back in restored]}")
    print(f"    biggest error = {max(errors):.4f}")
print()

print("Part 2: memory for the weights alone (1 GB = 1,000,000,000 bytes)")
print(f"  {'model':>6} {'fp16 (2 B)':>11} {'int8 (1 B)':>11} {'int4 (0.5 B)':>13}")
for billions in [1, 3, 7, 70]:
    params = billions * 1_000_000_000
    sizes = [params * bytes_per_weight / 1e9 for bytes_per_weight in (2, 1, 0.5)]
    print(f"  {billions:>5}B {sizes[0]:>8.1f} GB {sizes[1]:>8.1f} GB {sizes[2]:>10.1f} GB")
print("  Add room for the KV cache and the runtime on top of this.")
print()

EVAL_SET = [("Capital of India?", "New Delhi"), ("5 x 12?", "60"), ("Opposite of hot?", "cold"),
            ("Colour of a ripe banana?", "yellow"), ("Days in a leap year?", "366")]


def timed_answer(model, question):
    """Streams one answer; returns (seconds to the first piece of text, seconds in all, the text, pieces)."""
    asked = time.perf_counter()
    first, pieces = None, []
    try:
        stream = client.chat.completions.create(model=model, stream=True, messages=[
            {"role": "system", "content": "Answer in one to three words."}, {"role": "user", "content": question}])
        for chunk in stream:
            piece = chunk.choices[0].delta.content if chunk.choices else None
            if piece:
                first = first or time.perf_counter() - asked
                pieces.append(piece)
    except APIError as error:
        sys.exit(f"AI service problem with {model}: {error.message} (see the Set up page)")
    return first or 0.0, time.perf_counter() - asked, "".join(pieces), len(pieces)


print("Part 3: a mini benchmark on", len(EVAL_SET), "questions")
for model in MODELS:
    first_times, pieces, correct, seconds = [], 0, 0, 0.0
    for question, expected in EVAL_SET:
        first, total, text, count = timed_answer(model, question)
        first_times.append(first)
        pieces += count
        seconds += total
        correct += expected.lower() in text.lower()
    print(f"  {model}: {pieces} pieces of text in {seconds:.2f} s,"
          f" first text after about {sum(first_times) / len(first_times) * 1000:.0f} ms on average")
    print(f"    accuracy: {correct}/{len(EVAL_SET)} = {correct / len(EVAL_SET):.0%}")
print("Faster is only good if accuracy stays high enough for your task. Run it twice: network times vary.")
