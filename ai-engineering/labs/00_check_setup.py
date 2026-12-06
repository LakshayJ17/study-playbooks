# Lab 00 · Check your setup
# What: A short check of everything the labs need, and the one thing to do next.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-python-toolkit
import importlib.util
import os
import sys

todo = []


def line(ok, text, fix):
    print(("  ok    " if ok else "  todo  ") + text)
    if not ok:
        todo.append(fix)


print("Setup check")
version = sys.version_info[:2]
line(version >= (3, 10), f"Python {version[0]}.{version[1]}", "Install Python 3.10 or newer (Set up page).")
line(sys.prefix != sys.base_prefix, "virtual environment", "Make and turn on a virtual environment (Set up page).")
has_libraries = all(importlib.util.find_spec(name) for name in ("openai", "dotenv", "mcp"))
line(has_libraries, "lab libraries (openai, python-dotenv, mcp)", "Run: python -m pip install -r requirements.txt")
if has_libraries:
    from dotenv import load_dotenv
    load_dotenv()
has_settings = bool(os.environ.get("LLM_BASE_URL") and os.environ.get("LLM_API_KEY"))
line(has_settings, "AI settings (LLM_BASE_URL and LLM_API_KEY)", "For model labs: copy .env.example to .env and paste your free key.")
line(bool(os.environ.get("EMBED_API_KEY")), "embedding key (EMBED_API_KEY, only for labs 16, 31, 37 and 38)",
     "For labs 16, 31, 37 and 38: add a free Gemini key as EMBED_API_KEY in .env (Set up page).")
print("Next:", todo[0] if todo else "all set. Try: python3 01_vectors.py, then python3 10_first_call.py")
