/* Subject: the question bank quizzes of one subject. Opens with subject.html?id=GNED01 */
(async () => {
  await ready;
  const id = new URLSearchParams(location.search).get('id') || '';
  const { questions, errors } = await loadQuestionBank();
  const group = groupBySubject(questions).find(g => g.subject.id === id);

  if (!group) {
    const course = GE_COURSES.find(c => c.id === id);
    $('empty-text').textContent = errors[0] || (course ? `The ${course.title} quizzes are coming soon.` : 'This subject is not in your question bank.');
    $('empty-view').hidden = false;
    return;
  }

  const user = currentUser();
  const attempts = (user && user.attempts) || [];
  const topics = topicNames(group.questions);

  document.title = `${group.subject.title} | IskoQuiz`;
  $('subject-code').textContent = group.subject.code || 'Other subject';
  $('subject-title').textContent = group.subject.title;
  $('subject-summary').textContent = `${countText(topics.length, 'topic')} · ${countText(group.questions.length, 'question')}. Choose a quiz to start.`;
  $('bank-error').textContent = errors.join(' ');
  $('bank-error').hidden = !errors.length;

  // One row: quiz name, number of questions, best score and a Start button
  function quizRow(topic, type) {
    const list = pickQuestions(group.questions, topic, type);
    const key = bankQuizKey(id, topic, type);
    const scores = attempts.filter(attempt => attempt.key === key).map(attempt => attempt.percent);
    const best = scores.length ? ` · Best: ${Math.max(...scores)}%` : '';
    return `
      <li class="quiz-row">
        <div><strong>${QUESTION_TYPES[type] || 'All types'}</strong><div class="muted small">${countText(list.length, 'question')}${best}</div></div>
        <a href="${esc(bankQuizLink(id, topic, type))}" class="btn ${type ? 'btn-outline' : 'btn-primary'} btn-sm" aria-label="Start ${esc(quizTitle(topic, type))}">Start</a>
      </li>`;
  }

  // "All types" only shows when there is more than one type
  function quizCard(title, topic) {
    const types = Object.keys(QUESTION_TYPES).filter(type => pickQuestions(group.questions, topic, type).length);
    const rows = types.length > 1 ? ['', ...types] : types;
    return `
      <article class="card course-card quiz-card">
        <h3>${esc(title)}</h3>
        <ul class="quiz-rows">${rows.map(type => quizRow(topic, type)).join('')}</ul>
      </article>`;
  }

  $('whole-subject').innerHTML = quizCard('Whole subject', '');
  $('topics').innerHTML = topics.map(topic => quizCard(topic, topic)).join('');
  $('subject').hidden = false;
})();
