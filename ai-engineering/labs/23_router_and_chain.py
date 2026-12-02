"""Lab 23 · A router and a small chain

What it shows: two workflow patterns where your code stays in charge. A router sorts help-desk
    tickets into fees, exams or hostel (and checks the label it gets back). A chain writes an
    outline, checks it in code, then turns it into a reply. It starts with the routing cost sum.
Run it:  python3 23_router_and_chain.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
from llm import API_ERRORS, PRICES, cost_note, create, describe, explain_error, make_client, prompt_tokens, text_of

# Part 1: why routing saves money. Plain arithmetic with the lesson's numbers, no model needed.
TICKETS_PER_DAY = 1000
EASY_SHARE = 0.7                     # 7 in 10 tickets are simple questions
TICKET_IN, TICKET_OUT = 400, 200     # tokens for one answered ticket
ROUTER_IN, ROUTER_OUT = 450, 5       # the router reads the ticket and writes one word


def dollars(model, tokens_in, tokens_out):
    price_in, price_out = PRICES[model]
    return tokens_in * price_in / 1_000_000 + tokens_out * price_out / 1_000_000


print("Part 1: the cost of 1,000 tickets a day")
all_big = TICKETS_PER_DAY * dollars("claude-opus-5-5", TICKET_IN, TICKET_OUT)
print(f"Step 1: every ticket on claude-opus-5-5: 1000 x ${dollars('claude-opus-5-5', TICKET_IN, TICKET_OUT):.4f} = ${all_big:.2f}")
router = TICKETS_PER_DAY * dollars("claude-haiku-5-5", ROUTER_IN, ROUTER_OUT)
easy_count = round(TICKETS_PER_DAY * EASY_SHARE)
easy = easy_count * dollars("claude-haiku-5-5", TICKET_IN, TICKET_OUT)
hard = (TICKETS_PER_DAY - easy_count) * dollars("claude-opus-5-5", TICKET_IN, TICKET_OUT)
print(f"Step 2: router on claude-haiku-5-5 for all 1000: ${router:.4f}")
print(f"Step 3: {easy_count} easy tickets on haiku: ${easy:.4f}; {TICKETS_PER_DAY - easy_count} hard ones on opus: ${hard:.4f}")
routed = router + easy + hard
print(f"Step 4: with routing ${routed:.4f} a day, {all_big / routed:.2f} times cheaper")

# Part 2: a real router. The model only picks a label; your code decides what happens next.
LABELS = ["fees", "exams", "hostel"]
HANDLERS = {   # in a real app each label has its own prompt, team or model
    "fees": "Accounts team prompt (refunds, receipts, due dates)",
    "exams": "Exam cell prompt (hall tickets, dates, results)",
    "hostel": "Hostel warden prompt (rooms, mess, repairs)",
    "general": "General help prompt (anything the router could not sort)",
}
TICKETS = [
    "I paid the semester fee twice through UPI. How do I get Rs 45,000 back?",
    "My hall ticket for the 14 March maths paper shows the wrong photo.",
    "The fan in room B-204 has not worked for three days.",
]
client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)
total_in = total_out = 0


def ask(system, user_text, max_tokens=16000):
    """One model call. Returns the joined text and adds up the tokens for the bill."""
    global total_in, total_out
    try:
        response = create(client, max_tokens=max_tokens, system=system,
                          messages=[{"role": "user", "content": user_text}])
    except API_ERRORS as e:
        explain_error(e)
    total_in += prompt_tokens(response.usage)
    total_out += response.usage.output_tokens
    return text_of(response).strip()


# Describe each label: a bare list of words is easy to get wrong for a small model.
ROUTER_PROMPT = ("You sort college help-desk tickets. Labels:\n"
                 "fees = payments, refunds, receipts, scholarships\n"
                 "exams = hall tickets, exam dates, marks, results\n"
                 "hostel = rooms, mess food, repairs, wifi in the hostel\n"
                 "Reply with exactly one word: fees, exams or hostel.")


def route(ticket):
    """Ask for one label, then CHECK it. Models sometimes add words or invent a label."""
    reply = ask(ROUTER_PROMPT, ticket)
    found = [label for label in LABELS if label in reply.lower()]
    label = found[0] if len(found) == 1 else "general"   # zero or two labels: send to a safe default
    return reply, label


print()
print(describe())
print("Part 2: the router")
for number, ticket in enumerate(TICKETS, start=1):
    reply, label = route(ticket)
    print(f"Ticket {number}: {ticket}")
    print(f"  model said: {reply[:70]!r} -> route to {label}: {HANDLERS[label]}")

# Part 3: a chain of two calls with a check (a "gate") in between.
print()
print("Part 3: the chain (outline -> check -> reply)")
ticket = TICKETS[1]
outline = ask("Write an outline of 3 short bullet points for a polite reply to this ticket. Outline only.", ticket)
print("Step 1: outline from the model:")
print("  " + outline.replace("\n", "\n  "))
word_count = len(outline.split())
gate_ok = 0 < word_count <= 120              # a cheap check in code: not empty, not an essay
print(f"Step 2: gate check: {word_count} words, allowed 1 to 120 -> {'pass' if gate_ok else 'fail'}")
if gate_ok:
    final = ask("Turn this outline into a reply of at most 80 words to a student. Be kind and specific.",
                f"Ticket: {ticket}\nOutline:\n{outline}")
    print("Step 3: final reply:")
    print("  " + final.replace("\n", "\n  "))
else:
    print("Step 3: skipped. A failed gate stops the chain early, so you never pay for a bad second call.")

print()
print(f"Total for parts 2 and 3: {total_in} input tokens, {total_out} output tokens")
print(f"  {cost_note(total_in, total_out)}")
