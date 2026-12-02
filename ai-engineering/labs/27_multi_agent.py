"""Lab 27 · An orchestrator and two workers

What it shows: an orchestrator call splits one job into two briefs, two worker prompts write
    their parts at the same time, and a final call merges them. All agents share one "board"
    of facts. Then one single call does the same job, so you can compare calls and tokens.
    Free by default (a model on your laptop); add --claude for Claude.
Run it:  python3 27_multi_agent.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import time
from concurrent.futures import ThreadPoolExecutor

from llm import API_ERRORS, cost_note, create, describe, explain_error, make_client, prompt_tokens, text_of

# The shared state: every agent reads the same facts from here, and writes its output back.
board = {
    "facts": ("College tech fest 'Udaan', Saturday 14 March, main auditorium. "
              "9:30 opening, 10:00 coding contest, 13:00 lunch, 14:00 robotics demo, 17:00 prizes. "
              "Registration fee Rs 100, pay by UPI, last date 10 March, college ID card needed, "
              "teams of at most 3."),
    "plan": {},     # the orchestrator writes the two briefs here
    "drafts": {},   # each worker writes its part here
}
JOB = "Write a short WhatsApp notice for students about the fest: the day's schedule and the registration rules."
WORKERS = {   # worker name -> its own system prompt (its specialty)
    "schedule": "You write the schedule part of a notice: times and events only, one line each.",
    "rules": "You write the registration-rules part of a notice: fee, how to pay, last date, who can join.",
}
client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)
usage_log = {}           # agent name -> (input tokens, output tokens)


def call(agent, system, user_text):
    """One model call. Records its tokens under the agent's name, returns the text."""
    try:
        response = create(client, max_tokens=16000, system=system,
                          messages=[{"role": "user", "content": user_text}])
    except API_ERRORS as e:
        explain_error(e)
    usage_log[agent] = (prompt_tokens(response.usage), response.usage.output_tokens)
    return text_of(response).strip()


def parse_plan(reply):
    """Find the lines 'SCHEDULE: ...' and 'RULES: ...'. Model output is untrusted, so check it."""
    plan = {}
    for line in reply.splitlines():
        label, _, brief = line.partition(":")
        name = label.strip(" *-#").lower()
        if name in WORKERS and brief.strip():
            plan[name] = brief.strip()
    return plan


print(describe())
print("Job:", JOB)

print("\nStep 1: the orchestrator splits the job into two briefs")
plan_reply = call("orchestrator",
                  "You plan work for two writers. Reply with exactly two lines: "
                  "'SCHEDULE: <brief for the schedule writer>' and 'RULES: <brief for the rules writer>'.",
                  f"Job: {JOB}\nFacts: {board['facts']}")
board["plan"] = parse_plan(plan_reply)
if len(board["plan"]) < 2:   # a bad plan must not crash the run: fall back to a fixed split
    print("  the plan did not have both lines, so the code uses its default split")
    board["plan"] = {"schedule": "List the day's events with their times.",
                     "rules": "Explain the fee, how to pay, the last date and who can join."}
for name, brief in board["plan"].items():
    print(f"  brief for {name}: {brief}")

print("\nStep 2: the two workers write their parts at the same time")


def run_worker(name):
    # A handoff carries only what the worker needs: its brief and the shared facts.
    text = call(name, WORKERS[name], f"Brief: {board['plan'][name]}\nFacts: {board['facts']}\nAt most 60 words.")
    board["drafts"][name] = text
    return name


started = time.perf_counter()
with ThreadPoolExecutor(max_workers=2) as pool:   # two calls in parallel: the wait is the slower one
    list(pool.map(run_worker, WORKERS))
print(f"  both workers finished in {time.perf_counter() - started:.1f} s")
for name in WORKERS:
    print(f"  draft from {name}: {board['drafts'][name][:120]}")

print("\nStep 3: the orchestrator merges the drafts into one notice")
notice = call("merger", "You are an editor. Join the parts into one clear notice. Keep every time, date and fee.",
              f"Schedule part:\n{board['drafts']['schedule']}\n\nRules part:\n{board['drafts']['rules']}")
print("  " + notice[:300])

print("\nStep 4: the same job as ONE call, for comparison")
single = call("single", "You write short, clear notices for college students.",
              f"Job: {JOB}\nFacts: {board['facts']}\nAt most 120 words.")
print("  " + single[:300])

print("\nStep 5: what each agent used")
for agent in ("orchestrator", "schedule", "rules", "merger", "single"):   # a fixed order to print
    print(f"  {agent:12} {usage_log[agent][0]:6} in {usage_log[agent][1]:6} out")
multi = [usage_log[agent] for agent in ("orchestrator", "schedule", "rules", "merger")]
multi_in, multi_out = sum(i for i, _ in multi), sum(o for _, o in multi)
single_in, single_out = usage_log["single"]
print(f"Multi-agent: {len(multi)} calls, {multi_in} in + {multi_out} out tokens")
print(f"  {cost_note(multi_in, multi_out)}")
print(f"Single call: 1 call, {single_in} in + {single_out} out tokens")
print(f"  {cost_note(single_in, single_out)}")
print(f"The multi-agent run used {(multi_in + multi_out) / (single_in + single_out):.1f} times the tokens.")
print("Read both notices: if the single call is as good, the extra agents only added cost.")
