# Labs for the AI Engineering Playbook

Small Python programs, one or two per lesson. Each prints its working step by step,
so you can compare it with the numbers in the lesson.

## Run a lab

Open a terminal in this folder and type, for example:

    python3 01_vectors.py

(On Windows, type python instead of python3.)

## What you need (all free)

- Labs 00 to 09, 15, 17, 19, 20 and 22: only Python 3.10 or newer. No internet.
- The other labs talk to an AI model that runs on your own laptop, for free. Once, inside this folder:

      python3 -m venv .venv
      source .venv/bin/activate          (Windows: .venv\Scripts\activate)
      python -m pip install -r requirements.txt

  Then install Ollama from https://ollama.com and download the model once:

      ollama pull qwen2.5:7b

The page "Set up your laptop" in AI Engineering Playbook.html explains every step.
llm.py holds the shared settings for the model labs: which local model to use (LOCAL_MODEL),
and the optional paid route. Add --claude when you run a model lab to send the same requests
to Claude instead; that needs an API key and costs a little per call.

The data/handbook folder holds the handbook of a made-up college, used by the RAG labs.
