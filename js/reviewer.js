/* Reviewer: shows one saved material. Opens with reviewer.html?id=... */
(async () => {
  await ready;
  const params = new URLSearchParams(location.search);
  const id = params.get('id') || '';

  // GE reviewers are open to everyone. Saved materials need an account.
  const isGE = GE_REVIEWERS.some(reviewer => reviewer.id === id);
  if (!isGE && !requireLogin()) return;

  const material = findMaterial(id);
  if (!material) {
    $('empty-view').hidden = false;
    return;
  }

  document.title = `${material.title} | IskoQuiz`;
  $('reviewer').hidden = false;
  $('saved-msg').hidden = !params.has('saved');
  $('source').textContent = SOURCE_LABELS[material.source];
  $('title').textContent = material.title;
  $('summary').textContent = `${material.subject} · ${describeMaterial(material)}`;
  $('ai-note').hidden = material.source !== 'ai';

  // Buttons only show when they have something to open
  const quizLink = 'quiz.html?material=' + encodeURIComponent(id);
  $('quiz-btn').href = quizLink;
  $('quiz-btn').hidden = !material.questions.length;
  $('cards-btn').href = quizLink + '&mode=flashcard';
  $('cards-btn').hidden = !material.questions.length && !material.flashcards.length;
  $('edit-btn').href = 'create.html?edit=' + encodeURIComponent(id);
  $('edit-btn').hidden = isGE;

  const list = items => `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;

  // explanation and examples are only used by the GE reviewers
  $('sections').innerHTML = material.sections.length
    ? material.sections.map(section => `
        <section class="card stack">
          <h2>${esc(section.heading)}</h2>
          ${section.explanation ? `<p>${esc(section.explanation)}</p>` : ''}
          ${section.points && section.points.length ? list(section.points) : ''}
          ${section.examples && section.examples.length ? `<div class="example"><strong>Example situation</strong>${list(section.examples)}</div>` : ''}
        </section>`).join('')
    : '<p class="empty">This one has no reviewer notes. Use the buttons above to study.</p>';
})();
