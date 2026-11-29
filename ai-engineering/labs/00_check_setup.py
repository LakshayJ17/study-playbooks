"""Lab 00 · Check your setup

What it shows: checks your Python version, virtual environment, the anthropic package and
    the free local model (Ollama), then practises the Python you will use in every AI lab:
    dicts, JSON and f-string prompt templates.
Run it:  python3 00_check_setup.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import importlib.util
import json
import os
import sys
import urllib.request

print("Step 1: Python version")
major, minor = sys.version_info[:2]
print(f"  You have Python {major}.{minor}.", "Good." if (major, minor) >= (3, 10) else "Please install 3.10 or newer.")

print("Step 2: virtual environment")
in_venv = sys.prefix != sys.base_prefix  # inside a venv these two folders differ
print("  Running inside a virtual environment." if in_venv else
      "  Not inside a virtual environment. That is fine for offline labs; see the Set up page before installing packages.")

print("Step 3: the anthropic package (free; needed from lesson 13)")
found = importlib.util.find_spec("anthropic") is not None
print("  Installed." if found else "  Not installed yet. Later: python -m pip install -r requirements.txt")

print("Step 4: the free local model (Ollama; needed from lesson 13)")
try:
    # Ollama answers on this address when it is running. Nothing leaves your laptop.
    with urllib.request.urlopen("http://localhost:11434/api/tags", timeout=2) as reply:
        names = [m["name"] for m in json.load(reply).get("models", [])]
    print("  Ollama is running.", "The model qwen2.5:7b is ready." if "qwen2.5:7b" in names
          else "Download the model with: ollama pull qwen2.5:7b")
except (OSError, ValueError):
    print("  Ollama is not running or not installed yet. The Set up page, step 5, shows how.")

# Optional: only for running labs with --claude (paid). Never print a key, not even part of it.
key = os.environ.get("ANTHROPIC_API_KEY", "")
print("  (Optional) ANTHROPIC_API_KEY is set, so --claude will work." if key else
      "  (Optional) No ANTHROPIC_API_KEY: fine, the labs are free without it.")
print()

# A request to an AI model is just a Python dict that gets turned into JSON text.
print("Step 5: a request is a dict, sent as JSON")
request = {
    "model": "claude-opus-5-5",
    "max_tokens": 1000,
    "messages": [{"role": "user", "content": "Explain a vector in one line."}],
}
text = json.dumps(request)
print(f"  As JSON text it is {len(text)} characters long:")
print("  " + text)
back = json.loads(text)
print("  Read back, the first message says:", back["messages"][0]["content"])
print()

# Prompts are usually built from a template with f-strings.
print("Step 6: a prompt template")
template = "Summarise this {kind} in {n} bullet points:\n{body}"
prompt = template.format(kind="notice", n=2, body="Library closes at 8 pm during exams.")
print("  " + prompt.replace("\n", "\n  "))
words = prompt.split()
print(f"  {len(words)} words, {len(prompt)} characters. Lesson 8 shows why the model counts tokens instead.")
print()
print("Setup check finished.")
