# Study Playbooks

Three free, offline study playbooks that explain things slowly, with small real examples first. Live site: https://study-playbooks.vercel.app

| Folder | Playbook | What is inside |
|---|---|---|
| `infosys-prep/` | Infy Coding Playbook | The Infosys fresher coding round: 14 concept lessons and 75 solved problems in Python and Java (Scanner and BufferedReader), each with a step-by-step player, other ways to solve it, and stress-tested code. |
| `ai-engineering/` | AI Engineering Playbook | From zero to AI engineer: the maths with small numbers, how LLMs work, prompts, tools, RAG, agents and evals. The labs run free on a local model (Ollama). |
| `fullstack/` | Full Stack Playbook | Full-stack development from HTML to system design, in a fresher track and an experienced track, with HTML, JavaScript and SQL you can run inside the page. |
| `site_tools/` | | Puts the three built playbooks into one website and deploys it. |

Each playbook builds into a single self-contained HTML file (it works offline) and a PDF.

## Build

You need Python 3, Node.js, a Java JDK and Google Chrome (for the PDFs).
From the repository root, install PyMuPDF for lossless compression of the website's PDF downloads.

    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install 'PyMuPDF>=1.24.1,<2'

    (cd infosys-prep && python3 tools/build.py --deliver)
    (cd ai-engineering && python3 tools/build.py --deliver)
    (cd fullstack && python3 tools/build.py --deliver)
    python3 site_tools/make_site.py            # add --deploy to publish with the Vercel CLI

Each project's `CONTRACT.md` describes its content format.

## Test

    # Infy Coding Playbook
    python3 tools/test_all.py            # every solution (Python, Java, Java with Scanner, other ways) on its tests
    python3 tools/stress_test.py --all   # every solution against a brute force on random inputs
    node tools/test_tracers.js
    python3 tools/test_cheatsheet.py

    # AI Engineering Playbook
    node tools/test_tracers.js
    python3 tools/test_labs.py --python <a Python with the anthropic package>

    # Full Stack Playbook
    node tools/test_snippets.js          # every JavaScript and SQL playground
    node tools/test_tracers.js
    python3 tools/test_labs.py

## Notes

- "Reported in Infosys tests" means a candidate write-up or a preparation site says Infosys asked the question; each problem's source note says which. None of it is an official Infosys source.
- The shop data, handbook and companies in the examples are made up.
