# AI Engineering Playbook: how to use it

A slow, number-first path from zero to AI engineer. It covers the maths you need, how large language models work, building with model APIs (prompts, JSON, tools, RAG, agents, evals) and shipping real projects. It is completely free and works offline, on a laptop or a phone.

## What is in this folder

- **AI Engineering Playbook.html** is the main thing. It is the whole website in one file: 23 lessons with step-by-step players, quizzes, an 8-week roadmap, a glossary and interview questions. Your progress is saved in the browser.
- **AI Engineering Playbook.pdf** is the same content as a book, for reading or printing. The players appear as step-by-step tables.
- **labs** is a folder of small Python programs, one or two per lesson. You run them on a laptop.
- **README.md** and **README.pdf** are this guide.

## Open it on a laptop

1. Double-click **AI Engineering Playbook.html**. It opens in your browser (Chrome, Safari, Edge or Firefox).
2. Bookmark the page, so you can come back with one click.
3. Use the menu on the left. Start with **Home**, then **8-week roadmap**.

It needs no internet. Keep the file in the same place, because your progress is saved for that file in that browser.

## Open it on a phone

1. Send the HTML file to yourself, for example through Google Drive, email or WhatsApp to your own number.
2. On Android, download it and open it with Chrome. On an iPhone, save it to the Files app, open it and choose to open in Safari if asked.
3. Tap the menu button at the top left to see all lessons.

Phones are good for reading, quizzes, players and revision. The labs need a laptop.

## A good daily routine

1. Open the **8-week roadmap** and find today's day.
2. Read the lesson with a pen and paper. Work the "With real numbers" example yourself before reading the answer.
3. Use the **See it move** player. Change the numbers and run it again.
4. Run the lab, then change one thing in it and run it again.
5. Do **Check yourself** at the end. Say each answer out loud before pressing the button.
6. Press **Mark this lesson as done**, and tick the day on the roadmap.

About one hour a day is enough. If a day takes two sittings, that is normal.

## Running the labs

1. Open a terminal in the **labs** folder. On a Mac: right-click the folder in Finder and choose New Terminal at Folder. On Windows: open the folder, click the address bar, type cmd and press Enter.
2. Type the command shown on the lab page, for example:

        python3 01_vectors.py

3. On Windows, type python instead of python3.

Labs 00 to 09, 15, 17, 19, 20 and 22 need only Python 3.10 or newer, and no internet. The others talk to an AI model. They are free too: they use a model that runs on your own laptop through Ollama, a free program. You install the anthropic Python package and Ollama once, and download the model once. The **Set up your laptop** page in the website shows every step.

## It is all free

No account, no card and no API key are needed. Each model lab prints cost $0, and also what the same call would cost on a paid API, because that is what you will reason about at work. If you ever want to try Claude, the paid API, add --claude when you run a lab; the Set up page explains the optional key. Never put a key in code, screenshots or GitHub.

## Other pages in the website

- **Hands-on labs**: every lab with its code, what it shows and how to run it.
- **Quick revision**: the key idea of every lesson on a few pages. Turn on Test me to hide the answers.
- **Interview questions**: common AI engineering interview questions with short model answers.
- **Glossary**: about 80 terms in plain words, with a filter box.
- **Further reading**: a short, trusted list for after this playbook.

## Tips

- **Text size**: the Aa button at the top changes it. The moon button switches to a dark theme for night reading.
- **Search**: the search box at the top finds lessons, labs and glossary terms.
- **Progress lives in one browser.** If you clear browsing data or switch browsers, the ticks reset. The lessons do not change.
- **Sharing**: friends can use the same folder. Send the whole folder, not only the HTML file, so they get the labs too.

## If something does not work

- **The page looks plain or broken**: open the file in Chrome, Safari, Edge or Firefox, not inside an email or chat preview.
- **A lab says Python is too old**: install Python 3.10 or newer from python.org.
- **No module named anthropic**: activate your virtual environment, then install the package. The Set up page shows both.
- **A lab says it could not reach Ollama**: open the Ollama app, or run ollama serve in another terminal.
- **A lab says the model is not on this laptop**: run ollama pull qwen2.5:7b once.
