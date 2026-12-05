IskoQuiz - website code
=======================

HOW TO RUN
1. Install Node.js 22.13 or newer (LTS) from https://nodejs.org
2. Open a terminal in the backend folder:      cd backend
3. Install the packages (first time only):     npm install --omit=optional
4. Start it:                                   npm start
5. Open http://localhost:3000 in your browser
   Press Ctrl + C in the terminal to stop it.
- Settings are optional. Copy backend/.env.example to backend/.env to change them.
- Always use http://localhost:3000. Live Server or double-clicking a page cannot
  log in or save.

THE DATABASE
- It is one file: backend/data/iskoquiz.db. It is made the first time you start.
- Back up: stop the backend, then copy the backend/data folder.
- Never upload it. .gitignore blocks backend/data and .env.

AI IS OFF
- IskoQuiz needs no AI and no API key. The old generator only runs when
  ENABLE_AI=true and a paid key are in backend/.env (and npm install was run
  without --omit=optional).


FRONTEND FILES
- index.html       Home (hero, your stats, how it works)
- library.html     Library (My Reviewers, AI-Generated, GE Subjects, search)
- create.html      Create (PDF import, paste notes, AI, editor)
- subject.html     Question bank quizzes of one subject. Opens with subject.html?id=GNED01
- reviewer.html    Shows one saved reviewer. Opens with reviewer.html?id=...
- quiz.html        Take a Quiz (Quiz, Flashcard, Timed)
- progress.html    My Progress (profile, streak, badges, personal bests)
- challenge.html   Challenge a Friend (your own code, link, results)
- about.html       About, purpose and team
- contact.html     Help (FAQ and email links)
- login.html       Log in / Create account (@cvsu.edu.ph only)
- style.css        All styles. Phone layout is the last section (below 768px)

- js/app.js        Shared: accounts, streak/badge math, header/footer/menus
- js/data.js       GE course list, QUESTION_BANKS (list of JSON files),
                   QUIZZES and GE_REVIEWERS (empty for now)
- js/materials.js  Shared: saves, finds and deletes reviewers
- js/questionbank.js  Shared: checks, loads and groups the question banks
- js/importbank.js The JSON import card on the Create page
- js/editor.js     The "Review and edit" form on the Create page
- js/create.js     PDF import and AI generation on the Create page
- The other js files belong to the page with the same name.

BACKEND FILES
- backend/server.js     Starts everything: security rules, PDF route, website files
- backend/db.js         The SQLite database and its tables
- backend/auth.js       Register, log in, log out, sessions
- backend/records.js    Progress, attempts, reviewers, question banks, old data
- backend/validate.js   Checks everything the website sends
- backend/pdf.js        Gets the text out of a PDF
- backend/ai.js         Sends the notes to the AI and cleans its answer
- backend/errors.js     Makes error messages for students
- backend/.env.example  Example settings. Your real .env is private


HOW PDF IMPORT AND AI WORK (AI is off by default)
1. create.js sends the PDF to POST /api/extract.
2. pdf.js reads the text and sends it back. The PDF is not stored.
3. The text shows in the notes box so the student can check or fix it.
4. create.js sends the notes and choices to POST /api/generate.
5. ai.js asks the AI. ANSWER_SHAPE forces the answer into the same format
   every time, and RULES says to use only the notes.
6. editor.js shows the result. Nothing is saved until Save to Library.
7. materials.js sends it to the backend, and the Library shows it.

ACCOUNTS AND RECORDS
- Passwords are stored only as salted scrypt hashes.
- The login is a random token in an HttpOnly cookie. It lasts 7 days.
- Every private query uses the account in the cookie, so a student can only
  reach their own records.
- js/app.js calls GET /api/me once. Pages do "await ready", then use
  currentUser(), account.materials and account.banks.
- Accounts made in the browser before the backend existed move to the database
  when the student logs in there with the same password.

ADDING A QUESTION BANK (JSON, no AI)
For every student:
1. Copy question-banks/template.json, rename the copy and type your questions.
2. Save it in the question-banks folder.
3. Add its name to QUESTION_BANKS in js/data.js, e.g. 'question-banks/ethics.json'
4. Refresh the Library. If the file has a mistake, the Library says where.
Only for your account:
- Create page > Have a question bank? > Import JSON.

Rules for each question:
- subject, topic, question and explanation are required text
- questionType is knowledge, situational or analysis
- choices has exactly A, B, C and D, all different
- correctAnswer is A, B, C or D
- source is optional
- Start the subject with its code, e.g. "GNED 02 - Ethics", so it goes to that
  course. Other names go under Other Subjects.
- One mistake stops the whole file. Duplicates are skipped, never replaced.

ADDING GE REVIEWERS LATER
- Open js/data.js and follow the GE_REVIEWERS example in the comment.
- Each entry is one topic with notes, examples, questions and flashcards.
- It shows under its course in the Library by itself.

HEADER AND MENUS
- Written once in js/app.js (renderLayout). Change NAV and every page updates.
- Each page sets <body data-page="..." data-nav="..."> so the right menu
  item is highlighted.
- A new HTML page must also be added to PUBLIC_FILES in backend/server.js.

NOT DONE YET
- Email verification and password reset
- Challenges between two different devices (the challenge link is a sample)
- GE reviewer content
