/* Library: saved reviewers, AI-generated reviewers and GE subjects */
(async () => {
  await ready;
  const user = currentUser();
  let filter = 'all';
  let bank = []; // question bank subjects: [{ subject, questions }], loaded below

  // Text the search box looks through
  const searchText = words => esc(words.join(' ').toLowerCase());

  function materialCard(material) {
    const id = encodeURIComponent(material.id);
    return `
      <article class="card course-card" data-search="${searchText([material.title, material.subject])}">
        <div class="course-top"><span class="chip ${material.source === 'ai' ? 'chip-yellow' : 'chip-green'}">${SOURCE_LABELS[material.source]}</span><span>${new Date(material.updated).toLocaleDateString()}</span></div>
        <h3>${esc(material.title)}</h3>
        <p class="muted small">${esc(material.subject)}<br>${describeMaterial(material)}</p>
        <div class="btn-row">
          <a href="reviewer.html?id=${id}" class="btn btn-primary btn-sm">Open</a>
          <a href="create.html?edit=${id}" class="btn btn-plain btn-sm">Edit</a>
          <button type="button" class="btn btn-plain btn-sm" data-delete="${esc(material.id)}" aria-label="Delete ${esc(material.title)}">Delete</button>
        </div>
      </article>`;
  }

  // A course turns on by itself once data.js has its quiz or its reviewers
  function courseCard(course) {
    const quiz = QUIZZES[course.id];
    const topics = GE_REVIEWERS.filter(reviewer => reviewer.courseId === course.id);
    const group = bank.find(g => g.subject.id === course.id);
    const bankTopics = group ? topicNames(group.questions) : [];
    const status = group ? countText(group.questions.length, 'question') : topics.length ? countText(topics.length, 'topic') : quiz ? countText(quiz.questions.length, 'item') : 'Coming soon';
    return `
      <article class="card course-card" data-search="${searchText([course.code, course.title, ...topics.map(t => t.title), ...bankTopics])}">
        <div class="course-top"><span class="chip chip-green">${course.code || 'Other subject'}</span><span>${status}</span></div>
        <h3>${esc(course.title)}</h3>
        ${group ? `<p class="muted small">${countText(bankTopics.length, 'quiz topic')}</p>` : ''}
        ${topics.length ? `<ul class="topic-list">${topics.map(t => `<li><a href="reviewer.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a></li>`).join('')}</ul>` : ''}
        ${group ? `<a href="${esc(subjectLink(course.id))}" class="btn btn-primary btn-sm">View quizzes</a>` : ''}
        ${quiz ? `<a href="quiz.html?id=${course.id}" class="btn btn-primary btn-sm">Start quiz</a>` : ''}
      </article>`;
  }

  function renderMaterials(source, emptyText) {
    const list = myMaterials().filter(material => material.source === source);
    const loginText = '<p class="empty"><a href="login.html?next=library.html">Log in</a> to see your saved materials.</p>';
    $(source + '-grid').innerHTML = list.length ? list.map(materialCard).join('')
      : user ? `<p class="empty">${emptyText}</p>` : loginText;
    $(source + '-note').textContent = user ? `${list.length} saved` : '';
  }

  function renderAll() {
    renderMaterials('user', 'Nothing here yet. <a href="create.html">Make your own reviewer</a>.');
    renderMaterials('ai', 'Nothing here yet. <a href="create.html">Generate one from your notes or a PDF</a>.');
    $('ge-grid').innerHTML = GE_COURSES.map(courseCard).join('');
    const bankCount = bank.reduce((sum, group) => sum + (GE_COURSES.includes(group.subject) ? group.questions.length : 0), 0);
    $('ge-note').textContent = `${GE_COURSES.length} courses${bankCount ? ` · ${countText(bankCount, 'question')}` : ''}`;

    // Imported subjects that are not GE courses. Hidden when there are none.
    const others = bank.map(group => group.subject).filter(subject => !GE_COURSES.includes(subject));
    $('other-grid').innerHTML = others.map(courseCard).join('');
    $('other-note').textContent = countText(others.length, 'subject');
    $('other-pill').hidden = !others.length;
    applyFilter();
  }

  // Shows the chosen group, then hides the cards that do not match the search
  function applyFilter() {
    const search = $('search').value.trim().toLowerCase();
    let matches = 0;

    ['user', 'ai', 'ge', 'other'].forEach(source => {
      const section = $(source + '-section');
      let shown = 0;
      section.querySelectorAll('[data-search]').forEach(card => {
        card.hidden = !card.dataset.search.includes(search);
        if (!card.hidden) shown++;
      });
      const inFilter = filter === 'all' || filter === source;
      section.hidden = !inFilter || (search !== '' && shown === 0) || (source === 'other' && shown === 0);
      if (inFilter) matches += shown;
    });

    $('no-results').hidden = search === '' || matches > 0;
  }

  $('search').addEventListener('input', applyFilter);

  document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    applyFilter();
  }));

  // One listener for every Delete button
  document.querySelector('main').addEventListener('click', async e => {
    const id = e.target.dataset.delete;
    if (!id) return;
    if (!confirm('Delete this reviewer? This cannot be undone.')) return;
    try { await deleteMaterial(id); } catch (error) { return alert(error.message); }
    renderAll();
  });

  renderAll();

  // The question bank loads from files, so its quizzes show a moment later
  loadQuestionBank().then(({ questions, errors }) => {
    bank = groupBySubject(questions);
    $('bank-error').textContent = errors.join(' ');
    $('bank-error').hidden = !errors.length;
    renderAll();
  });
})();
