/* Take a Quiz: Quiz, Flashcard and Timed modes.
   quiz.html?id=GNED02      opens a GE course quiz from data.js
   quiz.html?material=...   opens a saved material (add &mode=flashcard for cards)
   quiz.html?bank=GNED02    opens question bank questions (add &topic=... and &type=...)

   Question bank quizzes show the answers only after the student submits.
   The other quizzes show the answer right after each question. */
(async () => {
  await ready;
  if (!requireLogin()) return;

  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const course = GE_COURSES.find(c => c.id === id);
  const material = findMaterial(params.get('material'));

  // Question bank
  const bankId = params.get('bank');
  const topic = params.get('topic') || '';
  const type = params.get('type') || '';
  const bank = bankId ? await loadBankQuiz() : null;
  const isBank = Boolean(bank);
  const quiz = bank || material || QUIZZES[id];

  async function loadBankQuiz() {
    const { questions, errors } = await loadQuestionBank();
    const group = groupBySubject(questions).find(g => g.subject.id === bankId);
    const picked = group ? pickQuestions(group.questions, topic, type) : [];
    if (picked.length) return { subject: group.subject, title: quizTitle(topic && picked[0].topic, type), questions: picked };
    $('empty-text').textContent = errors[0] || 'This quiz is not in your question bank.';
    return null;
  }

  if (!quiz) {
    if (!bankId) $('empty-text').textContent = course ? `The ${course.title} quiz is coming soon.` : 'Pick something to study from your Library.';
    $('empty-view').hidden = false;
    return;
  }

  const subject = bank ? bank.subject.title : material ? material.subject : course.title;
  const questions = quiz.questions;

  // Use the saved flashcards. If there are none, turn the questions into cards.
  const cards = !isBank && material && material.flashcards.length
    ? material.flashcards
    : questions.map(item => ({ front: item.q, back: [correctText(item), item.explain].filter(Boolean).join(': ') }));

  if (!questions.length && !cards.length) {
    $('empty-text').textContent = 'This reviewer has no questions or flashcards yet.';
    $('empty-view').hidden = false;
    return;
  }

  // Seconds for Timed mode. Question bank quizzes get 1 minute per question.
  const TIME_LIMIT = isBank ? questions.length * 60 : 300;
  const MIN_FOR_BEST = 5; // a shorter bank quiz is saved, but is not a personal best for the subject
  let current, score, answers, mode = 'quiz', flipped = false, timeLeft, timerId;

  $('quiz-wrap').hidden = false;
  $('quiz-subject').textContent = course ? `${course.code} · ${course.title}` : subject;
  $('quiz-title').textContent = quiz.title;
  if (isBank) {
    $('quiz-subject').textContent = subjectLabel(bank.subject);
    $('more-btn').href = $('quit-link').href = subjectLink(bank.subject.id);
    $('more-btn').hidden = false;
  }

  // The correct answer as words
  function correctText(item) {
    return item.type === 'id' ? item.answer : item.options[item.answer];
  }

  // Identification ignores capital letters, punctuation marks and extra spaces
  function simplify(text) {
    const simple = text.toLowerCase().replace(/[.,;:!?'"()-]/g, ' ').replace(/\s+/g, ' ').trim();
    return simple || text.trim(); // answers that are only symbols, like ! or ()
  }

  function isCorrect(item, picked) {
    return item.type === 'id' ? simplify(picked) === simplify(item.answer) : picked === item.answer;
  }

  // Number of questions or cards in the current mode
  function total() {
    return mode === 'flashcard' ? cards.length : questions.length;
  }

  function render() {
    const isCards = mode === 'flashcard';
    $('counter').textContent = `${isCards ? 'Card' : 'Question'} ${current + 1} of ${total()}`;
    $('score-text').textContent = isCards ? '' : isBank ? `Answered: ${answeredCount()} of ${questions.length}` : `Score: ${score}`;
    $('progress-fill').value = ((current + 1) / total()) * 100;
    $('back-btn').disabled = current === 0;
    $('next-btn').textContent = current < total() - 1 ? (isCards ? 'Next card' : 'Next question') : (isCards ? 'Finish' : isBank ? 'Submit quiz' : 'See results');

    if (isCards) renderCard();
    else renderQuestion();
  }

  function answeredCount() {
    return answers.filter(answer => answer !== undefined).length;
  }

  function renderCard() {
    const card = cards[current];
    $('card-side').textContent = flipped ? 'ANSWER' : 'QUESTION';
    $('card-text').textContent = flipped ? card.back : card.front;
  }

  // Quiz and Timed view
  function renderQuestion() {
    const item = questions[current];
    const picked = answers[current];
    const answered = picked !== undefined;
    const timeUp = mode === 'timed' && timeLeft <= 0;

    $('question').textContent = item.q;
    $('question-tag').hidden = !isBank;
    $('question-tag').textContent = isBank ? `${QUESTION_TYPES[item.questionType]} · ${item.topic}` : '';
    $('options').innerHTML = '';
    item.options.forEach((text, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.textContent = `${String.fromCharCode(65 + i)}. ${text}`;
      btn.disabled = (answered && !isBank) || timeUp;
      if (isBank) { btn.classList.toggle('selected', i === picked); btn.setAttribute('aria-pressed', i === picked); }
      else if (answered && i === item.answer) { btn.classList.add('correct'); btn.textContent += ' · Correct'; }
      else if (i === picked) { btn.classList.add('wrong'); btn.textContent += ' · Not quite'; }
      btn.addEventListener('click', () => pick(i));
      $('options').appendChild(btn);
    });

    // Identification: a text box instead of choices
    $('id-form').hidden = item.type !== 'id';
    $('id-answer').value = answered ? picked : '';
    $('id-answer').disabled = $('id-check').disabled = answered || timeUp;
    $('id-answer').classList.toggle('correct', answered && isCorrect(item, picked));
    $('id-answer').classList.toggle('wrong', answered && !isCorrect(item, picked));

    const result = item.type !== 'id' ? '' : isCorrect(item, picked || '') ? 'Correct! ' : `Not quite. Answer: ${item.answer}. `;
    $('explain').textContent = result + (item.explain || '');
    $('explain').hidden = isBank || !answered || !$('explain').textContent;
  }

  // answer is a position for choices, or text for identification
  function pick(answer) {
    if (isBank) { // can still be changed until the quiz is submitted
      answers[current] = answer;
      render();
      $('options').children[answer].focus();
      return;
    }
    if (answers[current] !== undefined) return;
    answers[current] = answer;
    if (isCorrect(questions[current], answer)) score++;
    render();
  }

  // Every mode starts from the first item
  function setMode(newMode) {
    mode = newMode;
    current = 0; score = 0; answers = []; flipped = false;
    document.querySelectorAll('[data-mode]').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === mode);
      b.setAttribute('aria-pressed', b.dataset.mode === mode);
    });
    $('result-view').hidden = $('review-view').hidden = true;
    $('quiz-status').hidden = $('progress-fill').hidden = false;
    $('quiz-actions').hidden = false;
    $('quiz-view').hidden = mode === 'flashcard';
    $('card-view').hidden = mode !== 'flashcard';
    $('timer').hidden = mode !== 'timed';
    clearInterval(timerId);
    if (mode === 'timed') startTimer();
    render();
  }

  function startTimer() {
    timeLeft = TIME_LIMIT;
    showTime();
    timerId = setInterval(() => {
      timeLeft--;
      showTime();
      if (timeLeft <= 0) { clearInterval(timerId); $('timer-text').textContent = "Time's up!"; if (isBank) showResults(); else render(); }
    }, 1000);
  }

  function showTime() {
    const pad = n => String(n).padStart(2, '0');
    $('timer-text').textContent = `${pad(Math.floor(timeLeft / 60))}:${pad(timeLeft % 60)}`;
  }

  async function showResults() {
    clearInterval(timerId);
    $('quiz-view').hidden = $('card-view').hidden = $('quiz-actions').hidden = true;
    $('result-view').hidden = false;

    // Flashcard review doesn't count as a scored attempt
    if (mode === 'flashcard') {
      $('result-title').textContent = 'All cards reviewed!';
      $('final-score').textContent = countText(cards.length, 'card');
      $('result-note').textContent = 'Flashcards are for practice, so there is no score.';
    } else {
      if (isBank) {
        score = questions.filter((item, i) => isCorrect(item, answers[i])).length;
        $('quiz-status').hidden = $('progress-fill').hidden = true;
        showReview();
      }
      const percent = Math.round((score / questions.length) * 100);
      const countsAsBest = !isBank || questions.length >= MIN_FOR_BEST;
      $('result-title').textContent = 'Quiz finished!';
      $('final-score').textContent = `${score} / ${questions.length}`;
      $('result-note').textContent = 'Saving...';
      $('restart-btn').disabled = true;
      if (isBank) window.scrollTo(0, 0);
      const problem = await recordResult(subject, {
        key: isBank ? bankQuizKey(bank.subject.id, topic, type) : params.get('material') || id,
        title: quiz.title, mode, score, total: questions.length,
      }, countsAsBest);
      $('restart-btn').disabled = false;
      $('result-note').textContent = problem ? `This score was not saved. ${problem}`
        : isBank ? `${percent}% · Saved to My Progress.${countsAsBest ? '' : ` Quizzes with less than ${MIN_FOR_BEST} questions do not change your personal best.`}`
        : 'Saved to My Progress.';
    }
  }

  // Every question with the student's answer, the correct answer and the explanation
  function showReview() {
    $('review-view').innerHTML = '<h2>Answers and explanations</h2>' + questions.map((item, i) => {
      const picked = answers[i];
      const right = isCorrect(item, picked);
      const options = item.options.map((text, n) => {
        const mark = n === item.answer ? 'correct' : n === picked ? 'wrong' : '';
        const note = n === item.answer ? ' · Correct answer' : n === picked ? ' · Your answer' : '';
        return `<div class="option ${mark}">${LETTERS[n]}. ${esc(text)}${note}</div>`;
      }).join('');
      return `
        <article class="card stack">
          <div class="section-head">
            <span class="muted small">Question ${i + 1} · ${esc(QUESTION_TYPES[item.questionType])} · ${esc(item.topic)}</span>
            <span class="chip ${right ? 'chip-win' : 'chip-lose'}">${right ? 'Correct' : picked === undefined ? 'No answer' : 'Not quite'}</span>
          </div>
          <p class="question-text">${esc(item.q)}</p>
          <div class="options">${options}</div>
          <p class="explain"><strong>Explanation:</strong> ${esc(item.explain)}${item.source ? `<br><span class="muted small">Source: ${esc(item.source)}</span>` : ''}</p>
        </article>`;
    }).join('');
    $('review-view').hidden = false;
  }

  // Ask first when some questions of a bank quiz have no answer
  function submitQuiz() {
    const missing = questions.length - answeredCount();
    const needsAsking = isBank && mode !== 'flashcard' && missing > 0;
    if (needsAsking && !confirm(`${countText(missing, 'question')} not answered yet. Submit anyway?`)) return;
    showResults();
  }

  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.disabled = btn.dataset.mode !== 'flashcard' && !questions.length; // cards only
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  $('id-form').addEventListener('submit', e => {
    e.preventDefault();
    const answer = $('id-answer').value.trim();
    if (answer) pick(answer);
  });

  $('next-btn').addEventListener('click', () => {
    if (current < total() - 1) { current++; flipped = false; render(); }
    else submitQuiz();
  });
  $('back-btn').addEventListener('click', () => { current--; flipped = false; render(); });
  $('flip-btn').addEventListener('click', () => { flipped = !flipped; render(); });
  $('restart-btn').addEventListener('click', () => setMode(mode));

  setMode(params.get('mode') === 'flashcard' || !questions.length ? 'flashcard' : 'quiz');
})();
