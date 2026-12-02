# Labs for the AI Engineering Playbook

Small Python programs, one or two per lesson. Each prints its working step by step,
so you can compare it with the numbers in the lesson.

## Run a lab

Open a terminal in this folder and type, for example:

    python3 01_vectors.py

(On Windows, type python instead of python3.)

## What you need (all free)

- Labs 00 to 09, 15, 17, 19, 20 and 22: only Python 3.10 or newer. No internet.
- The other labs talk to a free AI model with the standard openai library. Once, inside this folder:

      python3 -m venv .venv
      source .venv/bin/activate          (Windows: .venv\Scripts\activate)
      python -m pip install -r requirements.txt
      cp .env.example .env               (Windows: copy .env.example .env)

  Then open .env and paste your free key (Groq: https://console.groq.com/keys).
  Every model lab reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from it.
  .env is in .gitignore, so it never goes to GitHub.

The Set up page of the playbook explains every step, with the values for Groq, Gemini,
OpenRouter and Ollama.

The data/handbook folder holds the handbook of a made-up college, used by the RAG labs.
