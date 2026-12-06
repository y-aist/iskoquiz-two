IskoQuiz - website code
=======================

HOW TO RUN
- Double-click index.html, or open the folder in VS Code and use Live Server.
- Nothing to install. No backend, no frameworks, no libraries, no API keys.
- Use the same browser every time: your data is saved in that browser.

WHERE THE DATA IS SAVED (localStorage)
- iskoquiz.users      every account: name, email, password hash, challenge code,
                      streak days, best scores, badge counts, quiz history
- iskoquiz.session    the email of the logged-in student
- iskoquiz.materials  saved reviewers (each has an "owner" email)
- iskoquiz.banks      imported question banks (each has an "owner" email)
- All of it stays after a refresh. Clearing the browser data deletes it.
- Only a SHA-256 hash of the password is saved, never the password itself.
  This is a school project login: anyone using the same browser could open
  DevTools and see the saved data, so do not reuse a real password.

FRONTEND FILES
- index.html       Home (hero, your stats, how it works)
- library.html     Library (My Reviewers, GE Subjects, search)
- create.html      Create (make your own reviewer, import a JSON question bank)
- subject.html     Question bank quizzes of one subject. Opens with subject.html?id=GNED01
- reviewer.html    Shows one saved reviewer. Opens with reviewer.html?id=...
- quiz.html        Take a Quiz (Quiz, Flashcard, Timed)
- progress.html    My Progress (profile, streak, badges, best scores, history)
- challenge.html   Challenge a Friend (compare best scores with a classmate's code)
- about.html       About, purpose and team
- contact.html     Help (FAQ and email links)
- login.html       Log in / Create account (@cvsu.edu.ph only)
- style.css        All styles. Phone layout is the last section (below 768px)

- js/app.js           Shared: localStorage, accounts, streak/badge math, header/footer/menus
- js/data.js          The list of GE courses
- js/ge-questions.js  The GE question bank (GE_QUESTIONS)
- js/materials.js     Shared: saves, finds and deletes reviewers
- js/questionbank.js  Shared: checks, loads and groups the question banks
- js/importbank.js    The JSON import card on the Create page
- js/editor.js        The "Review and edit" form on the Create page
- js/create.js        "Make it myself" and editing a saved reviewer
- The other js files belong to the page with the same name.

JAVASCRIPT FEATURES (for the rubric)
1. Log in / create account with form validation (CvSU email, 8+ char password)
2. Quizzes: answer checking, score, explanations, Timed mode, Flashcards,
   random question order
3. Library search and filters
4. Reviewer editor (add/delete topics, questions, flashcards)
5. JSON question bank import with error checking
6. Progress: streak, badges, best scores, history (saved in localStorage)
7. Challenge: compare best scores with another account

ADDING GE QUESTIONS
- Open js/ge-questions.js and add questions in the same format as the others.
- Rules for each question:
  - subject, topic, question and explanation are required text
  - questionType is knowledge, situational or analysis
  - choices has exactly A, B, C and D, all different
  - correctAnswer is A, B, C or D
  - source is optional (chapter or page of the reviewer)
  - Start the subject with its code, e.g. "GNED 02 - Ethics", so it goes to
    that course. Other names go under Other Subjects.
- A question with a mistake is skipped and the Library shows a warning.
  The browser console (F12) lists every mistake.

IMPORTING A QUESTION BANK (only for your account)
- Create page > Have a question bank? > Import JSON.
- Use question-banks/template.json as the starting point.
- One mistake stops the whole file. Duplicates are skipped, never replaced.

HEADER AND MENUS
- Written once in js/app.js (renderLayout). Change NAV and every page updates.
- Each page sets <body data-page="..." data-nav="..."> so the right menu
  item is highlighted.

NOT DONE YET
- Email verification and password reset
- Challenges between two different devices (needs a real server)
- GE reviewer notes (the GE quizzes are ready)
