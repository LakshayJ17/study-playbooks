"""Lab 00 · Check your setup

What it shows: a short check of everything the labs need, and the one thing to do next.
Run it:  python3 00_check_setup.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import importlib.util
import json
import os
import sys
import urllib.request

todo = []   # the fixes, in the order to do them


def line(ok, text, fix=None):
    print(("  ok    " if ok else "  todo  ") + text)
    if not ok and fix:
        todo.append(fix)


print("Setup check")
version = sys.version_info[:2]
line(version >= (3, 10), f"Python {version[0]}.{version[1]}", "Install Python 3.10 or newer (Set up, laptop step 1).")
line(sys.prefix != sys.base_prefix, "virtual environment", "Make and turn on a virtual environment (Set up, laptop step 2).")
line(importlib.util.find_spec("anthropic") is not None, "lab libraries", "Run: python -m pip install -r requirements.txt")

# An AI model: a free key, or Ollama on this laptop. One of them is enough.
provider = os.environ.get("LLM_PROVIDER", "").lower()
key_names = {"groq": "GROQ_API_KEY", "gemini": "GEMINI_API_KEY", "openrouter": "OPENROUTER_API_KEY"}
has_key = provider in key_names and bool(os.environ.get(key_names[provider]))
try:
    with urllib.request.urlopen("http://localhost:11434/api/tags", timeout=2) as reply:
        ollama = bool(json.load(reply).get("models"))
except (OSError, ValueError):
    ollama = False
model_text = f"AI model: free {provider} key" if has_key else "AI model: Ollama" if ollama else "AI model (only for model labs)"
line(has_key or ollama, model_text, "For model labs: set a free Groq or Gemini key, or start Ollama (Set up page).")

print("Next:", todo[0] if todo else "all set. Try: python3 01_vectors.py")
