/* Take a Quiz: Quiz, Flashcard and Timed modes. Opens with quiz.html?id=GNED02 */
(() => {
  if (!requireLogin()) return;

  const id = new URLSearchParams(location.search).get('id');
  const course = GE_COURSES.find(c => c.id === id);
  const quiz = QUIZZES[id];

  if (!quiz) {
    $('empty-text').textContent = course ? `The ${course.title} quiz is coming soon.` : 'Pick a course from the GE library.';
    $('empty-view').hidden = false;
    return;
  }

  const questions = quiz.questions;
  const TIME_LIMIT = 300; // seconds for Timed mode
  let current, score, answers, mode = 'quiz', flipped = false, timeLeft, timerId;

  $('quiz-wrap').hidden = false;
  $('quiz-subject').textContent = `${course.code} · ${course.title}`;
  $('quiz-title').textContent = quiz.title;

  function render() {
    const item = questions[current];
    const picked = answers[current];
    const timeUp = mode === 'timed' && timeLeft <= 0;

    $('counter').textContent = `Question ${current + 1} of ${questions.length}`;
    $('score-text').textContent = `Score: ${score}`;
    $('progress-fill').style.width = ((current + 1) / questions.length) * 100 + '%';
    $('back-btn').disabled = current === 0;
    $('next-btn').textContent = current === questions.length - 1 ? 'See results' : 'Next question';

    // Quiz / Timed view
    $('question').textContent = item.q;
    $('options').innerHTML = '';
    item.options.forEach((text, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.textContent = `${String.fromCharCode(65 + i)}. ${text}`;
      btn.disabled = picked !== undefined || timeUp;
      if (picked !== undefined && i === item.answer) { btn.classList.add('correct'); btn.textContent += ' · Correct'; }
      else if (i === picked) { btn.classList.add('wrong'); btn.textContent += ' · Not quite'; }
      btn.addEventListener('click', () => pick(i));
      $('options').appendChild(btn);
    });
    $('explain').textContent = item.explain;
    $('explain').hidden = picked === undefined;

    // Flashcard view
    $('card-side').textContent = flipped ? 'ANSWER' : 'QUESTION';
    $('card-text').textContent = flipped ? `${item.options[item.answer]}: ${item.explain}` : item.q;
  }

  function pick(i) {
    if (answers[current] !== undefined) return;
    answers[current] = i;
    if (i === questions[current].answer) score++;
    render();
  }

  function setMode(newMode) {
    mode = newMode;
    flipped = false;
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
      if (timeLeft <= 0) { clearInterval(timerId); $('timer-text').textContent = "Time's up!"; render(); }
    }, 1000);
  }

  function showTime() {
    const pad = n => String(n).padStart(2, '0');
    $('timer-text').textContent = `${pad(Math.floor(timeLeft / 60))}:${pad(timeLeft % 60)}`;
  }

  function showResults() {
    clearInterval(timerId);
    $('quiz-view').hidden = $('card-view').hidden = $('quiz-actions').hidden = true;
    $('result-view').hidden = false;
    $('final-score').textContent = `${score} / ${questions.length}`;
    // Flashcard review doesn't count as a scored attempt
    if (mode !== 'flashcard') recordResult(course.title, Math.round((score / questions.length) * 100));
  }

  function restart() {
    current = 0; score = 0; answers = [];
    $('result-view').hidden = true;
    $('quiz-actions').hidden = false;
    setMode(mode);
  }

  document.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-mode]').forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    setMode(btn.dataset.mode);
  }));

  $('next-btn').addEventListener('click', () => {
    if (current < questions.length - 1) { current++; flipped = false; render(); }
    else showResults();
  });
  $('back-btn').addEventListener('click', () => { current--; flipped = false; render(); });
  $('flip-btn').addEventListener('click', () => { flipped = !flipped; render(); });
  $('restart-btn').addEventListener('click', restart);

  restart();
})();
