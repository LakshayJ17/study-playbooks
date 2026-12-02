"""Shared setup for the model labs (10 to 21): which model to use, and how to reach it.

FREE by default. The labs talk to a model that runs on your own laptop through Ollama.
Ollama understands the same Messages API format as Claude, so the code is the same.
No account, no API key, no cost. One-time setup (see the Set up page):
    1. install Ollama from https://ollama.com
    2. in a terminal:  ollama pull qwen2.5:7b      (a 4.7 GB download)

PAID, optional. Add --claude when you run a lab to send the same requests to Claude:
    python3 10_first_call.py --claude      (needs an API key; see the Set up page)
"""
import os
import sys

try:
    import anthropic
except ImportError:
    sys.exit("The anthropic package is not installed. Activate your virtual environment, then run: "
             "python -m pip install -r requirements.txt (see the Set up page).")

LOCAL_MODEL = os.environ.get("LOCAL_LLM_MODEL", "qwen2.5:7b")   # free. Smaller laptops: set LOCAL_LLM_MODEL=qwen2.5:3b (8 GB) or qwen2.5:1.5b (4 GB)
LOCAL_URL = os.environ.get("LOCAL_LLM_URL", "http://localhost:11434")   # where Ollama listens
CLAUDE_MODEL = "claude-opus-5-5"  # paid. "claude-haiku-5-5" costs about 40 times less

USE_CLAUDE = "--claude" in sys.argv
MODEL = CLAUDE_MODEL if USE_CLAUDE else LOCAL_MODEL

# Claude prices in US dollars per million tokens: (input, output)
PRICES = {"claude-opus-5-5": (4.00, 20.00), "claude-sonnet-5-5": (2.00, 10.00),
          "claude-haiku-5-5": (0.10, 0.50), "claude-fable-5-2": (8.00, 40.00)}
API_ERRORS = anthropic.APIError   # the parent of every error the library raises for a request


def make_client():
    """A client for the chosen model. Both cases use the same anthropic library."""
    if USE_CLAUDE:
        if not os.environ.get("ANTHROPIC_API_KEY"):
            sys.exit("No API key found. Set ANTHROPIC_API_KEY first (see the Set up page), "
                     "or run without --claude to use the free local model.")
        return anthropic.Anthropic()           # reads ANTHROPIC_API_KEY from the environment
    return anthropic.Anthropic(base_url=LOCAL_URL, api_key="ollama")   # Ollama ignores the key


def _claude_extras(params):
    # Claude only: low effort for quick, cheap answers, and a safety net: if the model declines
    # for a policy reason, the API retries on a fallback model.
    params.setdefault("output_config", {"effort": "low"})
    return dict(params, betas=["server-side-fallback-2026-07-01"], fallbacks="default")


def create(client, **params):
    """Send one request and return the response."""
    if USE_CLAUDE:
        return client.beta.messages.create(model=MODEL, **_claude_extras(params))
    return client.messages.create(model=MODEL, **params)


def stream(client, **params):
    """Like create, but the answer arrives piece by piece. Use it in a `with` block."""
    if USE_CLAUDE:
        return client.beta.messages.stream(model=MODEL, **_claude_extras(params))
    return client.messages.stream(model=MODEL, **params)


def text_of(response):
    """Join the text blocks. Other blocks (thinking, tool_use) are skipped."""
    return "".join(block.text for block in response.content if block.type == "text")


def prompt_tokens(usage):
    """Every input token of one request. When a prompt starts like an earlier one, Ollama (and
    Claude's prompt cache) report the reused part apart, as cache_read_input_tokens. Add it back."""
    return (usage.input_tokens + (getattr(usage, "cache_read_input_tokens", 0) or 0)
            + (getattr(usage, "cache_creation_input_tokens", 0) or 0))


def claude_cost(input_tokens, output_tokens, model=CLAUDE_MODEL):
    """What these tokens cost on a Claude model, in US dollars."""
    price_in, price_out = PRICES[model]
    return input_tokens * price_in / 1_000_000 + output_tokens * price_out / 1_000_000


def cost_note(input_tokens, output_tokens):
    """One line about the bill for these tokens."""
    paid = claude_cost(input_tokens, output_tokens)
    if USE_CLAUDE:
        return f"cost ${paid:.6f} on {MODEL}"
    return f"cost $0 (free, on your laptop); on {CLAUDE_MODEL} it would be ${paid:.6f}"


def explain_error(e):
    """Stop with one friendly sentence instead of a long error report."""
    if isinstance(e, anthropic.APIConnectionError):
        if USE_CLAUDE:
            sys.exit("Could not reach the API. Check your internet connection and try again.")
        sys.exit(f"Could not reach Ollama at {LOCAL_URL}. Open the Ollama app (or run: ollama serve) and try again.")
    if isinstance(e, anthropic.NotFoundError) and not USE_CLAUDE:
        sys.exit(f"The model {MODEL} is not on this laptop yet. Run:  ollama pull {MODEL}")
    if isinstance(e, anthropic.AuthenticationError):
        sys.exit("The API did not accept your key. Check ANTHROPIC_API_KEY (see the Set up page).")
    if isinstance(e, anthropic.RateLimitError):
        sys.exit("Too many requests for now. Wait a minute and run the lab again.")
    if isinstance(e, anthropic.APIStatusError):
        sys.exit(f"The model returned an error ({e.status_code}): {e.message}")
    sys.exit(f"Something went wrong talking to the model: {e}")


def describe():
    """Which model this run uses, in one line."""
    if USE_CLAUDE:
        return f"Model: {MODEL} through the Claude API (paid)"
    return f"Model: {MODEL} on your laptop through Ollama (free). Add --claude to use Claude instead."
