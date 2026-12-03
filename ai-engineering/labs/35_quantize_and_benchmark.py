# Lab 35 · Quantize by hand, then benchmark
# What: Turns 5 weights into int8 and int4 by hand (scale, round, de-quantize, error), prints the memory table for 1B to 70B models, and times two fake models on a tiny eval set.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-slm-quantization
import time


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
ANSWERS = {
    "fp16 model": {question: answer for question, answer in EVAL_SET},
    "int4 model": {question: answer for question, answer in EVAL_SET} | {"Days in a leap year?": "365"},
}
SPEED = {"fp16 model": 0.004, "int4 model": 0.002}   # pretend seconds per token


def fake_model(model, question):
    time.sleep(0.02)   # pretend: reading the prompt, before the first token
    for word in (ANSWERS[model][question] + " is my answer to your question").split():
        time.sleep(SPEED[model])
        yield word


print("Part 3: a mini benchmark on", len(EVAL_SET), "questions")
for model in ANSWERS:
    first_token_times, tokens, correct = [], 0, 0
    start = time.perf_counter()
    for question, expected in EVAL_SET:
        asked = time.perf_counter()
        words = []
        for word in fake_model(model, question):
            if not words:
                first_token_times.append(time.perf_counter() - asked)
            words.append(word)
        tokens += len(words)
        correct += " ".join(words).startswith(expected)
    seconds = time.perf_counter() - start
    print(f"  {model}: {tokens} tokens in {seconds:.2f} s = about {tokens / seconds:.0f} tokens/s,"
          f" first token after about {sum(first_token_times) / len(first_token_times) * 1000:.0f} ms")
    print(f"    accuracy: {correct}/{len(EVAL_SET)} = {correct / len(EVAL_SET):.0%}")
print("Faster is only good if accuracy stays high enough for your task.")
