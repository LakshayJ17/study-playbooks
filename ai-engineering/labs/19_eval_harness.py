# Lab 19 · A small eval harness
# What: Grades two versions of a help-desk ticket classifier on the same 10 test cases, prints a table for every case, the accuracy of each version and which cases changed.
# Run: python3 19_eval_harness.py (optional: python3 19_eval_harness.py --model)
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-evals
import sys

# The test set: (ticket, expected label). Real cases plus edge cases on purpose:
# an empty ticket, a ticket that fits two labels, and words hidden inside other words.
CASES = [
    ("I paid my semester fee twice, please return the extra amount.", "fees"),
    ("When will the end-semester exam timetable come out?", "exams"),
    ("The fan in my hostel room is not working.", "hostel"),
    ("How do I apply for re-evaluation of my maths paper?", "exams"),
    ("Can I pay the hostel fee in two parts?", "fees"),
    ("My library card is lost.", "other"),
    ("Mess food made me sick before my exam.", "hostel"),
    ("Which room is my exam in?", "exams"),
    ("Phone charger stolen from my hostel room.", "hostel"),
    ("", "other"),
]


def classify_v1(ticket):
    t = ticket.lower()
    if "exam" in t:
        return "exams"
    if "hostel" in t:
        return "hostel"
    if "fee" in t:
        return "fees"
    return "other"


def classify_v2(ticket):
    t = ticket.lower()
    rules = [("fees", ["fee", "refund", "charge"]),
             ("hostel", ["hostel", "mess", "room"]),
             ("exams", ["exam", "marks", "re-evaluation"])]
    for label, keywords in rules:
        if any(k in t for k in keywords):   # careful: "charge" is also inside "charger"
            return label
    return "other"


def grade(output, expected):
    return output.strip().lower() == expected


def show_table(columns):
    print(f"  {'#':>2}  {'ticket':<44}{'expected':<10}" + "".join(f"{name:<14}" for name in columns))
    for i, (ticket, expected) in enumerate(CASES):
        text = (ticket[:38] + "...") if len(ticket) > 41 else (ticket or "(empty)")
        cells = "".join(f"{out + (' pass' if grade(out, expected) else ' FAIL'):<14}" for out in
                        (outputs[i] for outputs in columns.values()))
        print(f"  {i + 1:>2}  {text:<44}{expected:<10}" + cells)


def accuracy_line(name, outputs):
    passed = sum(grade(out, expected) for out, (_, expected) in zip(outputs, CASES))
    print(f"  {name}: {passed} of {len(CASES)} correct = {100 * passed / len(CASES):.0f}%")
    return passed


# Step 1: run both versions on the SAME cases and grade every output.
v1 = [classify_v1(ticket) for ticket, _ in CASES]
v2 = [classify_v2(ticket) for ticket, _ in CASES]
print(f"Step 1: {len(CASES)} test cases, graded by exact match")
show_table({"v1": v1, "v2": v2})
print()

# Step 2: the headline numbers.
print("Step 2: accuracy")
p1, p2 = accuracy_line("v1", v1), accuracy_line("v2", v2)
print(f"  one case is worth {100 / len(CASES):.0f} percentage points here; with 50 cases it would be 2")
print()

# Step 3: what changed. A better total can still hide new failures (regressions).
fixed = [i + 1 for i, (a, b, (_, e)) in enumerate(zip(v1, v2, CASES)) if not grade(a, e) and grade(b, e)]
broken = [i + 1 for i, (a, b, (_, e)) in enumerate(zip(v1, v2, CASES)) if grade(a, e) and not grade(b, e)]
print("Step 3: which cases changed from v1 to v2")
print(f"  fixed by v2:  cases {fixed}")
print(f"  broken by v2: cases {broken}")
print(f"  net: {p1} + {len(fixed)} - {len(broken)} = {p2} correct. Read the broken cases before shipping v2.")

# Optional: the same cases through a free AI model. Only this part needs the openai library and a key.
if "--model" in sys.argv:
    import os

    from dotenv import load_dotenv
    from openai import APIError, OpenAI

    load_dotenv()
    if not os.environ.get("LLM_API_KEY"):
        sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
    client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=os.environ["LLM_API_KEY"])
    MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")
    system = ("Classify the student help-desk ticket into exactly one label: fees, exams, hostel or other. "
              "Reply with the label only, in lower case.")
    outputs = []
    for ticket, _ in CASES:
        try:
            reply = client.chat.completions.create(model=MODEL, messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": ticket or "(empty ticket)"}])
        except APIError as error:
            sys.exit(f"AI service problem: {error.message} (see the Set up page)")
        outputs.append((reply.choices[0].message.content or "").strip().lower()[:12])   # strict: "The label is fees." fails
    print()
    print(f"Step 4: the same cases through {MODEL}, graded the same way")
    show_table({"v2": v2, "model": outputs})
    accuracy_line("model", outputs)
