# Infy Coding Playbook: how to use it

Prep material for the Infosys SP / DSE hiring test: the coding round and the interviews after it
(Specialist Programmer and Digital Specialist Engineer).
It works offline. There is no login and no internet needed, except for the
"More practice like this" links at the end of each problem.


## What is in this folder

- **Infy Coding Playbook.html**: the main study website. Use it on a laptop.
- **Infy Coding Playbook (Python).pdf**: the same lessons as a book, with Python code.
- **Infy Coding Playbook (Java).pdf**: the same book, with Java code.
- **README.md** and **README.pdf**: this guide (the same text in two formats).

Study with the website. Read a PDF on your phone, or print it.


## 1. Open it

**On a laptop (Mac or Windows)**

1. Double-click **Infy Coding Playbook.html**. It opens in your browser
   (Chrome, Edge, Safari or Firefox).
2. Bookmark it: press Cmd + D on a Mac, or Ctrl + D on Windows.
   Next time, open it from the bookmark.

**On a phone**

1. Send yourself the Python or Java PDF (WhatsApp, Google Drive, email or a cable).
2. Open it in any PDF reader.

The website file often shows a blank page on phones, especially iPhones.
On a phone, use the PDF.


## 2. The buttons at the top

- **Search box**: type a topic or a problem name, for example "xor", "window" or
  "heap". Use the arrow keys and Enter, or click a result.
- **AA**: changes the text size: normal, large, larger.
- **Moon / sun**: switches between the light and dark look. Dark is easier at night.
- **Py | Java**: picks your language. The code on every page switches with it.
- **Menu (three lines)**: on a small window the left menu hides behind this button.

The website remembers your text size, colour choice and language.


## 3. Your daily routine

The **21-day plan** (left menu) gives you one concept and two or three problems
per day, plus one tip. Do one day at a time and tick the day when you finish it.

**Step 1: learn the concept**

1. Open the day's concept page. Read "In one line" and "Real-life picture" first.
2. Go to "See it move". This is the step player:
   - Press the **next** button (the right-pointing triangle) one step at a time.
   - Read the note at the top of each step. Watch which boxes change colour.
   - Change the input boxes and press **Run this input** to try your own example.
     **Back to sample** puts the original example back.
3. Look at "Template code" and "Common mistakes".

Player controls, from left to right: first step, previous step, play/pause,
next step, last step. The slider jumps to any step. "Slow / Normal / Fast" sets
the play speed. You can also click the player and use the left and right arrow keys.

**Step 2: solve the day's problems**

1. Open the problem and tick **Hide the solution until I try**.
   Now you only see the question, "Understand it" and "Spot the pattern".
2. Try it yourself for 20 to 30 minutes, on paper or in your code editor
   (see section 4).
3. Press **Show the solution**. Read "Brute force first" and "The smart idea",
   watch "Watch it run", then read the code.
4. Read **Time and space**, just below the code. It shows how fast the brute
   force and the smart idea are, why, and what that means with real numbers.
   Interviewers often ask for exactly this.
5. Read **Traps to avoid** at the end. Many lost marks come from these.
6. Press **Mark as solved**.

The tick for "Hide the solution until I try" stays on for every problem until
you untick it.


## 4. Write and run your own code

The website shows code but does not run your code. Practise the way the exam
works: your program reads the input and prints only the answer.

You need Python 3, or Java (any JDK from version 8 on; 17 or 21 is a good choice).
To check, type this in a terminal:

    python3 --version
    java -version

If one is missing, install Python from python.org, or Java from adoptium.net.

**Python**

1. Save your code as `sol.py`.
2. Put the sample input in a file called `input.txt` in the same folder.
3. In a terminal in that folder, run:

       python3 sol.py < input.txt

   On Windows, type `python` instead of `python3`, and use Command Prompt:
   the `< input.txt` part does not work in PowerShell. In PowerShell, type
   `Get-Content input.txt | python sol.py` instead.

**Java**

1. Save your code as `Main.java`. The class must be called `Main`.
2. Put the sample input in `input.txt` in the same folder.
3. Run:

       javac Main.java
       java Main < input.txt

   In Windows PowerShell, use `Get-Content input.txt | java Main` for the second line.

Your output must match the sample output exactly. Do not print extra words
such as "Answer:".


## 5. The other pages (left menu)

- **Exam pattern**: what the test looks like: number of questions, time, marking.
- **How to read any question**: a 6-step routine for long story-style questions.
- **Pattern finder**: paste a question and its clue words light up, with the
  likely technique. Use "Try an example" to see how it works.
- **Speed limits (Big-O)**: tells you from the constraints whether your idea is
  fast enough. Drag the slider to see it.
- **Problem bank**: all 45 problems. Filter by difficulty, topic, source,
  solved or not, or name.
- **Mock test**: picks 3 problems with a 3-hour timer, or 2 with 90 minutes.
  Solve them in your own editor. Press **Finish and show solutions** at the end.
  The timer keeps running if you leave the page. **Cancel the mock** stops it.
- **Exam-day playbook**: the first 10 minutes, how partial marks work, an
  edge-case checklist to tick before each submit, and what WA / TLE / RE mean.
- **Quick revision**: every pattern and every problem in one line each, with
  its key idea, time and space. It also has a speed table, the cost of everyday
  Python or Java operations, and last checks before you submit. Tick
  **Test me: hide the answers**, say each answer aloud, then press
  **Show the answer** to check yourself.
- **Python & Java cheat sheet**: everyday code lines (reading input, sorting,
  maps, stacks, heaps, strings) for when there is no autocomplete.
- **Sources**: where the exam information comes from.


## 6. The last week before the exam

- Take a mock test every two or three days.
- Go through **Quick revision** with Test me turned on. Re-open any problem
  whose idea or time you could not say.
- Re-solve problems you already marked as solved, without looking at the code.
- The night before: read Quick revision, the Exam-day playbook and the cheat
  sheet. Then sleep.


## 7. Your progress (the ticks)

- Your ticks are saved in the browser on this computer. There is no account.
- Keep the HTML file in this folder and open it in the same browser each time.
- Moving the file, switching browsers, using a private or incognito window, or
  clearing your browsing data can reset the ticks to zero.
  The lessons and code are never lost, only the ticks.


## 8. Sharing with a friend

Send them this whole folder, or just the HTML file and one PDF.
The HTML file is about 1.1 MB and each PDF is about 23 MB.
It works the same way on their computer, and their ticks are their own.


## 9. If something looks wrong

- **Blank page**: open the HTML file in Chrome or Edge on a laptop.
  On a phone, use the PDF instead.
- **Text too small or too big**: use the AA button, or zoom the browser with
  Cmd + / Cmd - (Mac) or Ctrl + / Ctrl - (Windows).
- **Too bright**: press the moon button.
- **Ticks disappeared**: see section 7.
- **"More practice" links do not open**: they need internet.


## For changing the content (optional)

The source files are in the `infosys-prep` folder next to this one.
Edit them, then rebuild everything with:

    cd infosys-prep
    python3 tools/build.py --deliver

The content rules are in `infosys-prep/CONTRACT.md`.
