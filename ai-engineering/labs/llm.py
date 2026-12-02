"""Shared setup for the model labs (10 to 29): which model to use, and how to reach it.

FREE by default. The labs talk to a model that runs on your own laptop through Ollama.
Ollama understands the same Messages API format as Claude, so the code is the same.
No account, no API key, no cost. One-time setup (see the Set up page):
    1. install Ollama from https://ollama.com
    2. in a terminal:  ollama pull qwen2.5:7b      (a 4.7 GB download)

FREE, no strong laptop needed. Use the free tier of a cloud provider instead of Ollama.
Get a free key (see the Set up page), then set two things in the terminal, for example:
    export LLM_PROVIDER=groq            (or gemini, or openrouter)
    export GROQ_API_KEY="your-key"      (GEMINI_API_KEY, OPENROUTER_API_KEY)
    export LLM_MODEL=...                (optional: another model of that provider)
These providers speak the OpenAI "chat completions" format, not the Messages API. This file
translates each request and answer, so the labs do not change. Free tiers have daily limits.

PAID, optional. Add --claude when you run a lab to send the same requests to Claude:
    python3 10_first_call.py --claude      (needs an API key; see the Set up page)
"""
import json
import os
import sys
import urllib.error
import urllib.request
from types import SimpleNamespace

LOCAL_MODEL = os.environ.get("LOCAL_LLM_MODEL", "qwen2.5:7b")   # free. Smaller laptops: set LOCAL_LLM_MODEL=qwen2.5:3b (8 GB) or qwen2.5:1.5b (4 GB)
LOCAL_URL = os.environ.get("LOCAL_LLM_URL", "http://localhost:11434")   # where Ollama listens
CLAUDE_MODEL = "claude-opus-5-5"  # paid. "claude-haiku-5-5" costs about 40 times less

# Free cloud providers (checked on their docs in December 2026; free models change, so the
# Set up page tells you to check). url = the OpenAI-compatible base URL; key = where the key lives.
CLOUD = {
    # https://console.groq.com/docs/openai and https://console.groq.com/docs/tool-use
    "groq": {"name": "Groq", "url": "https://api.groq.com/openai/v1", "key": "GROQ_API_KEY",
             "model": "llama-3.3-70b-versatile", "keys_page": "https://console.groq.com/keys",
             "models_page": "https://console.groq.com/docs/models"},
    # https://aistudio.google.com/docs/openai and https://aistudio.google.com/docs/models/gemini-3.8-flash
    "gemini": {"name": "Google Gemini", "url": "https://generativelanguage.googleapis.com/v1beta/openai",
               "key": "GEMINI_API_KEY", "model": "gemini-3.8-flash",
               "keys_page": "https://aistudio.google.com/apikey", "models_page": "https://aistudio.google.com/docs/models"},
    # https://openrouter.ai/docs/quickstart and https://openrouter.ai/docs/faq (":free" models)
    "openrouter": {"name": "OpenRouter", "url": "https://openrouter.ai/api/v1", "key": "OPENROUTER_API_KEY",
                   "model": "google/gemma-4-31b-it:free", "keys_page": "https://openrouter.ai/keys",
                   "models_page": "https://openrouter.ai/models?q=free"},
}
RETIRED = {"github": "GitHub Models was retired on July 30, 2026 (https://docs.github.com/en/github-models)."}
CLOUD_MAX_TOKENS = 4096   # free tiers cap the answer length, and some count max_tokens against a per-minute limit

USE_CLAUDE = "--claude" in sys.argv
PROVIDER = os.environ.get("LLM_PROVIDER", "ollama").strip().lower() or "ollama"
if not USE_CLAUDE and PROVIDER != "ollama" and PROVIDER not in CLOUD:
    reason = RETIRED.get(PROVIDER, f'LLM_PROVIDER="{PROVIDER}" is not one the labs know.')
    sys.exit(f"{reason} Use one of: ollama, {', '.join(CLOUD)} (see the Set up page).")
USE_CLOUD = PROVIDER in CLOUD and not USE_CLAUDE
SETTINGS = CLOUD.get(PROVIDER) if USE_CLOUD else None
if USE_CLAUDE:
    MODEL = CLAUDE_MODEL
elif USE_CLOUD:
    MODEL = os.environ.get("LLM_MODEL") or SETTINGS["model"]
else:
    MODEL = LOCAL_MODEL

try:
    import anthropic
except ImportError:
    anthropic = None
    if not USE_CLOUD:
        sys.exit("A library the labs need is not installed yet. Activate your virtual environment, then run: "
                 "python -m pip install -r requirements.txt (see the Set up page).")

# Claude prices in US dollars per million tokens: (input, output)
PRICES = {"claude-opus-5-5": (4.00, 20.00), "claude-sonnet-5-5": (2.00, 10.00),
          "claude-haiku-5-5": (0.10, 0.50), "claude-fable-5-2": (8.00, 40.00)}


class CloudError(Exception):
    """An error from a free cloud provider. status is the HTTP code (None: no connection)."""
    def __init__(self, status, message):
        super().__init__(message)
        self.status_code, self.message = status, message


# Labs catch these: every error a request can raise, whichever way the model is reached
API_ERRORS = (anthropic.APIError, CloudError) if anthropic else (CloudError,)


def make_client():
    """A client for the chosen model."""
    if USE_CLAUDE:
        if not os.environ.get("ANTHROPIC_API_KEY"):
            sys.exit("No API key found. Set ANTHROPIC_API_KEY first (see the Set up page), "
                     "or run without --claude to use the free local model.")
        return anthropic.Anthropic()           # reads ANTHROPIC_API_KEY from the environment
    if USE_CLOUD:
        key = os.environ.get(SETTINGS["key"])
        if not key:
            sys.exit(f"No key found for {SETTINGS['name']}. Get a free key at {SETTINGS['keys_page']}, "
                     f"then set {SETTINGS['key']} in this terminal (see the Set up page).")
        url = os.environ.get("LLM_BASE_URL", SETTINGS["url"]).rstrip("/")   # LLM_BASE_URL: only for tests
        return SimpleNamespace(url=url, key=key)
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
    if USE_CLOUD:
        return _cloud_create(client, params)
    return client.messages.create(model=MODEL, **params)


def stream(client, **params):
    """Like create, but the answer arrives piece by piece. Use it in a `with` block."""
    if USE_CLAUDE:
        return client.beta.messages.stream(model=MODEL, **_claude_extras(params))
    if USE_CLOUD:
        return _WholeAnswer(_cloud_create(client, params))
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
    if USE_CLOUD:
        return f"cost $0 (free tier of {SETTINGS['name']}); on {CLAUDE_MODEL} it would be ${paid:.6f}"
    return f"cost $0 (free, on your laptop); on {CLAUDE_MODEL} it would be ${paid:.6f}"


def explain_error(e):
    """Stop with one friendly sentence instead of a long error report."""
    if isinstance(e, CloudError):
        _explain_cloud_error(e)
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
    if USE_CLOUD:
        return f"Model: {MODEL} on the free tier of {SETTINGS['name']} (free, with daily limits)"
    return f"Model: {MODEL} on your laptop through Ollama (free). Add --claude to use Claude instead."


# ---- The free cloud path: Messages API requests in, OpenAI chat completions out, and back ----

def _get(block, field, default=None):
    """Read a field from a block, whether it is a dict (written by a lab) or an object (from a reply)."""
    return block.get(field, default) if isinstance(block, dict) else getattr(block, field, default)


def _plain_text(content):
    """Text of a string or a list of blocks (used for system prompts and tool results)."""
    if isinstance(content, str):
        return content
    return "\n".join(_get(b, "text", "") for b in content or [] if _get(b, "type") == "text")


def _to_openai_messages(system, messages):
    """Messages API turns -> OpenAI chat messages. The system prompt becomes the first message;
    a tool_use block becomes a tool call; each tool_result block becomes its own "tool" message."""
    out = [{"role": "system", "content": _plain_text(system)}] if system else []
    for turn in messages:
        role, content = turn["role"], turn["content"]
        if isinstance(content, str):
            out.append({"role": role, "content": content})
            continue
        texts, calls, results = [], [], []
        for b in content:
            kind = _get(b, "type")
            if kind == "text":
                texts.append(_get(b, "text", ""))
            elif kind == "tool_use":
                calls.append({"id": _get(b, "id"), "type": "function",
                              "function": {"name": _get(b, "name"), "arguments": json.dumps(_get(b, "input") or {})}})
            elif kind == "tool_result":
                answer = _plain_text(_get(b, "content", ""))
                if _get(b, "is_error"):
                    answer = "Error: " + answer
                results.append({"role": "tool", "tool_call_id": _get(b, "tool_use_id"), "content": answer})
            # thinking blocks are skipped: other providers cannot read them
        if role == "assistant":
            message = {"role": "assistant", "content": "".join(texts) or None}
            if calls:
                message["tool_calls"] = calls
            out.append(message)
        else:
            out += results   # tool answers must come straight after the assistant's tool calls
            if texts:
                out.append({"role": "user", "content": "\n".join(texts)})
    return out


def _to_openai_request(params):
    body = {"model": MODEL, "messages": _to_openai_messages(params.get("system"), params["messages"]),
            "max_tokens": min(params.get("max_tokens", CLOUD_MAX_TOKENS), CLOUD_MAX_TOKENS)}
    for name in ("temperature", "top_p"):
        if name in params:
            body[name] = params[name]
    if params.get("stop_sequences"):
        body["stop"] = params["stop_sequences"]
    tools = [t for t in params.get("tools") or [] if "input_schema" in t]   # only tools we run ourselves
    if tools:
        body["tools"] = [{"type": "function", "function": {"name": t["name"], "description": t.get("description", ""),
                                                           "parameters": t["input_schema"]}} for t in tools]
        choice = (params.get("tool_choice") or {}).get("type")
        if choice == "any":
            body["tool_choice"] = "required"
        elif choice == "tool":
            body["tool_choice"] = {"type": "function", "function": {"name": params["tool_choice"]["name"]}}
    # Claude-only settings (output_config, cache_control, thinking) have no match here and are left out
    return body


def _from_openai_reply(data):
    """An OpenAI chat completion -> an object shaped like a Messages API response."""
    choice = (data.get("choices") or [{}])[0]
    message = choice.get("message") or {}
    content = []
    if message.get("content"):
        content.append(SimpleNamespace(type="text", text=message["content"]))
    for n, call in enumerate(message.get("tool_calls") or [], start=1):
        try:
            args = json.loads(call["function"].get("arguments") or "{}")
        except json.JSONDecodeError:
            args = {}   # the model wrote broken JSON; the tool sees no arguments
        content.append(SimpleNamespace(type="tool_use", id=call.get("id") or f"call_{n}",
                                       name=call["function"]["name"], input=args))
    finish = choice.get("finish_reason")
    if any(b.type == "tool_use" for b in content):
        stop = "tool_use"
    else:
        stop = {"length": "max_tokens", "content_filter": "refusal"}.get(finish, "end_turn")
    usage = data.get("usage") or {}
    return SimpleNamespace(id=data.get("id"), type="message", role="assistant", model=data.get("model", MODEL),
                           content=content, stop_reason=stop,
                           usage=SimpleNamespace(input_tokens=usage.get("prompt_tokens", 0),
                                                 output_tokens=usage.get("completion_tokens", 0),
                                                 cache_read_input_tokens=0, cache_creation_input_tokens=0))


def _cloud_create(client, params):
    """POST one request with the standard library (no extra package needed)."""
    request = urllib.request.Request(
        client.url + "/chat/completions", data=json.dumps(_to_openai_request(params)).encode(),
        headers={"Authorization": f"Bearer {client.key}", "Content-Type": "application/json",
                 "User-Agent": "ai-engineering-playbook-labs"})   # some providers block Python's default name
    try:
        with urllib.request.urlopen(request, timeout=120) as reply:
            return _from_openai_reply(json.loads(reply.read()))
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace")
        try:
            data = json.loads(raw)
            data = data[0] if isinstance(data, list) else data   # Gemini can wrap the error in a list
            message = (data.get("error") or {}).get("message") or raw
        except (ValueError, AttributeError, IndexError):
            message = raw
        raise CloudError(e.code, message[:300]) from None
    except (urllib.error.URLError, TimeoutError) as e:
        raise CloudError(None, str(e)) from None


class _WholeAnswer:
    """stream() for the cloud path: the whole answer arrives at once, then is handed out the same
    way as a real stream (text_stream and get_final_message), so the labs need no change."""
    def __init__(self, response):
        self.response = response
        self.text_stream = iter([text_of(response)])

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False

    def get_final_message(self):
        return self.response


def _explain_cloud_error(e):
    name, message = SETTINGS["name"], (e.message or "").lower()
    if e.status_code is None:
        sys.exit(f"Could not reach {name}. Check your internet connection and try again.")
    if e.status_code in (401, 403) or (e.status_code == 400 and "api key" in message):
        sys.exit(f"{name} did not accept your key. Check {SETTINGS['key']} (see the Set up page).")
    if e.status_code == 429:
        sys.exit(f"The free limit of {name} is used up for now. Wait a minute (or until tomorrow for a "
                 f"daily limit) and run the lab again, or switch LLM_PROVIDER to another provider.")
    if e.status_code == 404 or "model" in message and ("not found" in message or "does not exist" in message
                                                         or "not a valid model" in message):
        sys.exit(f"{name} does not know the model {MODEL}. Pick one from {SETTINGS['models_page']} "
                 f"and set LLM_MODEL, or unset LLM_MODEL to use the default.")
    sys.exit(f"{name} returned an error ({e.status_code}): {e.message}")
