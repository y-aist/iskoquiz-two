IskoQuiz - website code
=======================

Files
- index.html       Home (hero, your stats, GE course library, how it works)
- login.html       Log in / Create account (CvSU email only: @cvsu.edu.ph)
- create.html      Create Quiz (upload or paste notes, type the subject, settings)
- quiz.html        Take a Quiz (Quiz, Flashcard, Timed). Opens with quiz.html?id=GNED02
- progress.html    My Progress (profile, streak, badges, personal bests)
- challenge.html   Challenge a Friend (your own code, link, results)
- style.css        All styles. Phone layout is the last section (below 768px)
- img/logo.png     Logo (header + login), img/favicon.png (browser tab)

- js/data.js       GE course list + QUIZZES (empty until we add quizzes)
- js/app.js        Shared: accounts, streak/badge math, header/footer/tab bar
- js/home.js, login.js, create.js, quiz.js, progress.js, challenge.js
                   One small file per page

How accounts work (for now)
- Accounts are saved in the browser (localStorage), so they only exist on
  the device/browser where they were made. Passwords are stored hashed.
- Every new account starts at zero: 0-day streak, 0 badges, no scores,
  and gets its own challenge code (ISKO-####).
- Streak, badges and personal bests are calculated from what the account
  actually did. Finishing a quiz calls recordResult() in js/app.js.

Adding a quiz later
- Open js/data.js and follow the example in the comment
  (QUIZZES.GNED02 = { title, questions: [...] }).
- The course card on Home turns on by itself.

Header and menus
- The header, footer and phone tab bar are written once in js/app.js
  (renderLayout). Change the menu there and every page updates.
- Each page sets <body data-page="..." data-nav="..."> so the right menu
  item is highlighted.

How to view
- Double-click index.html, or better, run a local server
  (VS Code "Live Server" extension). Password hashing needs file://,
  localhost or https.
- Phone view on a computer: F12 in Chrome > Toggle device toolbar.

Still needs a backend (e.g. Firebase + an AI API)
- Real login that works across devices (Firebase Auth, Google sign-in
  limited to cvsu.edu.ph)
- Notes-to-quiz generator
- Challenges between two different devices
