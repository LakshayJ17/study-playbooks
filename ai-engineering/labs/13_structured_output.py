"""Lab 13 · JSON you can trust

What it shows: why "please reply in JSON" can break, then pulls fields out of three job
    posts into a Pydantic model, prints a table and checks the meaning of the values.
    Free by default on a local model: ask for JSON, validate, retry once with the error.
    Add --claude to use Claude's structured outputs, which guarantee the shape.
Run it:  python3 13_structured_output.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import json
from typing import Literal

from pydantic import BaseModel, Field, ValidationError   # pydantic comes with the anthropic package

from llm import API_ERRORS, MODEL, USE_CLAUDE, cost_note, create, describe, explain_error, make_client, text_of


class JobPost(BaseModel):
    """The fields our program needs. Pydantic turns this class into a JSON Schema."""
    role: str
    company: str
    city: str
    work_mode: Literal["office", "remote", "hybrid"]    # an enum: only these three words are allowed
    years_experience: int = Field(description="Minimum years of experience asked for; 0 if freshers are welcome")
    skills: list[str] = Field(description="Skills the post names, each as a short phrase")


POSTS = [   # made-up job posts
    "Kavya Tech, Pune: we are hiring a Junior Python Developer. Freshers welcome. You should know "
    "Python, SQL and Git. Work from our Hinjewadi office five days a week.",
    "BlueRiver Analytics wants a Data Analyst with at least 2 years of Excel, SQL and Power BI. "
    "Fully remote; the team sits in Bengaluru.",
    "Tara Foods (Chennai) needs a Java Backend Engineer, 3+ years, Spring Boot and REST APIs. "
    "Hybrid: three days a week in the office.",
]

# Step 1: what can go wrong when you only ask nicely for JSON (no model call needed)
print("Step 1: a chatty reply is not JSON")
chatty = 'Sure! Here is the JSON:\n{"role": "Data Analyst", "years_experience": "two"}'
try:
    json.loads(chatty)
except json.JSONDecodeError as e:
    print("  json.loads failed:", e)


def problems_in(e):
    """A Pydantic ValidationError as one short line per problem."""
    return [f"{'.'.join(str(x) for x in err['loc']) or 'the reply'}: {err['msg']}" for err in e.errors()]


print("\nStep 2: valid JSON can still be the wrong shape")
almost = json.loads('{"role": "Data Analyst", "years_experience": "two"}')   # this part parses
try:
    JobPost.model_validate(almost)
except ValidationError as e:
    print(f"  Pydantic found {e.error_count()} problems:")
    for line in problems_in(e):
        print("   ", line)

print("\nStep 3: the schema, made from the JobPost class")
schema = JobPost.model_json_schema()
print("  required:", schema["required"])
print("  work_mode must be one of:", schema["properties"]["work_mode"]["enum"])
print(f"  as JSON it is {len(json.dumps(schema))} characters. The free path puts it in the system prompt;")
print("  the Claude path sends it as output_format, and the API then forces the reply to match it.")

SYSTEM = "You extract details from job posts. Use only facts stated in the post."
# The free path can only ask nicely: the schema goes into the instructions
FREE_SYSTEM = (SYSTEM + " Reply with only one JSON object and nothing else: no code fences, no other "
               "words. It must match this JSON Schema:\n" + json.dumps(schema))
client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)


def ask_for(post):
    return f"<job_post>\n{post}\n</job_post>\n\nExtract the job details."


def extract_free(post):
    """Ask for JSON, then check it ourselves. On a failure, retry once with the exact error."""
    messages = [{"role": "user", "content": ask_for(post)}]
    used_in = used_out = 0
    for attempt in (1, 2):
        response = create(client, max_tokens=16000, system=FREE_SYSTEM, messages=messages)
        # Ollama reports the start of the prompt it reused from the last call apart; add it back
        used_in += response.usage.input_tokens + (response.usage.cache_read_input_tokens or 0)
        used_out += response.usage.output_tokens
        text = text_of(response)
        try:
            job = JobPost.model_validate(json.loads(text))   # json.loads checks the syntax, Pydantic the shape
            print(f"    attempt {attempt}: valid JSON that fits JobPost")
            return job, used_in, used_out
        except json.JSONDecodeError as e:
            error = f"json.loads failed: {e}"
        except ValidationError as e:
            error = f"Pydantic found {e.error_count()} problem(s): " + "; ".join(problems_in(e))
        print(f"    attempt {attempt}: {error}")
        # Show the model its own reply and the exact error, then ask once more
        messages += [{"role": "assistant", "content": text or "(empty)"},
                     {"role": "user", "content": f"That reply was not valid. {error}. "
                                                 "Reply again with only the corrected JSON object."}]
    print("    gave up after 2 attempts: skip this post (a real program would log it)")
    return None, used_in, used_out


def extract_claude(post):
    """Structured outputs: the API guarantees a reply that matches JobPost."""
    response = client.beta.messages.parse(
        model=MODEL,
        max_tokens=16000,                        # a ceiling, not a target
        system=SYSTEM,
        messages=[{"role": "user", "content": ask_for(post)}],
        output_format=JobPost,                   # the reply must match this schema
        output_config={"effort": "low"},         # extraction is a simple task
        betas=["server-side-fallback-2026-07-01"],  # safety net: if the model declines for a policy reason,
        fallbacks="default",                        # the API retries on a fallback model
    )
    used = (response.usage.input_tokens, response.usage.output_tokens)
    if response.stop_reason != "end_turn":     # cut off or declined: there may be no valid JSON
        print("    stopped early:", response.stop_reason)
        return None, *used
    print("    the reply matches JobPost (guaranteed by the API)")
    return response.parsed_output, *used     # parsed_output is a JobPost object


print("\n" + describe())
print("Step 4: extract the fields from each post,",
      "with structured outputs" if USE_CLAUDE else "asking for JSON and checking it")
jobs, total_in, total_out = [], 0, 0
for n, post in enumerate(POSTS, start=1):
    print(f"  post {n}:")
    try:
        job, used_in, used_out = (extract_claude if USE_CLAUDE else extract_free)(post)
    except API_ERRORS as e:
        explain_error(e)
    total_in += used_in
    total_out += used_out
    print(f"    {used_in} in + {used_out} out tokens, {cost_note(used_in, used_out)}")
    jobs.append(job)

print("\nStep 5: the results as a table (plain Python objects, no string parsing)")
print(f"  {'Role':<26}{'Company':<20}{'City':<11}{'Mode':<8}{'Years':<7}Skills")
for job in jobs:
    if job:
        print(f"  {job.role:<26}{job.company:<20}{job.city:<11}{job.work_mode:<8}{job.years_experience:<7}"
              + ", ".join(job.skills))

print("\nStep 6: a valid shape is not the truth, so check the meaning too")
for n, (post, job) in enumerate(zip(POSTS, jobs), start=1):
    if not job:
        print(f"  post {n}: no data to check")
        continue
    problems = []
    for field in ("company", "city"):        # a copied name should appear in the post itself
        if getattr(job, field).lower() not in post.lower():
            problems.append(f"{field} '{getattr(job, field)}' is not in the post")
    if not 0 <= job.years_experience <= 40:
        problems.append(f"years_experience {job.years_experience} is not believable")
    print(f"  post {n}:", "; ".join(problems) if problems else "looks right")
print(f"\nTotal: {total_in} tokens in + {total_out} out, {cost_note(total_in, total_out)}")
