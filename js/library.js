/* Library: saved reviewers and GE subjects */
(() => {
  const user = currentUser();
  let filter = 'all';
  const { questions, errors } = loadQuestionBank();
  const bank = groupBySubject(questions); // [{ subject, questions }]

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

  // A course turns on by itself once the question bank has questions for it
  function courseCard(course) {
    const group = bank.find(g => g.subject.id === course.id);
    const topics = group ? topicNames(group.questions) : [];
    return `
      <article class="card course-card" data-search="${searchText([course.code, course.title, ...topics])}">
        <div class="course-top"><span class="chip chip-green">${course.code || 'Other subject'}</span><span>${group ? countText(group.questions.length, 'question') : 'Coming soon'}</span></div>
        <h3>${esc(course.title)}</h3>
        ${group ? `<p class="muted small">${countText(topics.length, 'quiz topic')}</p>
        <a href="${esc(subjectLink(course.id))}" class="btn btn-primary btn-sm">View quizzes</a>` : ''}
      </article>`;
  }

  function renderAll() {
    const list = myMaterials();
    $('user-grid').innerHTML = list.length ? list.map(materialCard).join('')
      : user ? '<p class="empty">Nothing here yet. <a href="create.html">Make your own reviewer</a>.</p>'
      : '<p class="empty"><a href="login.html?next=library.html">Log in</a> to see your saved materials.</p>';
    $('user-note').textContent = user ? `${list.length} saved` : '';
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

    ['user', 'ge', 'other'].forEach(source => {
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
  document.querySelector('main').addEventListener('click', e => {
    const id = e.target.dataset.delete;
    if (!id) return;
    if (!confirm('Delete this reviewer? This cannot be undone.')) return;
    deleteMaterial(id);
    renderAll();
  });

  $('bank-error').textContent = errors.join(' ');
  $('bank-error').hidden = !errors.length;
  renderAll();
})();
