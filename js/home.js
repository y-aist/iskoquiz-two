/* Home: greeting, account stats and the GE course library */
(() => {
  const user = currentUser();

  if (user) {
    $('hero-chip').textContent = `Welcome back, ${user.name.split(' ')[0]}!`;
    $('hero-buttons').innerHTML = `
      <a href="#library" class="btn btn-primary">Browse GE courses</a>
      <a href="create.html" class="btn btn-outline">Make a quiz</a>`;

    const stats = [
      ['flame', 'yellow', 'Daily streak', `${currentStreak(user.days)} days`],
      ['medal', 'green', 'Badges earned', earnedBadges(user).length],
      ['trophy', 'green', 'Personal best', Object.keys(user.bests).length ? `${topScore(user)}%` : '–'],
    ];
    $('stats').innerHTML = stats.map(([ic, color, label, value]) => `
      <div class="card stat">
        <span class="icon-box ${color}">${icon(ICONS[ic])}</span>
        <div><div class="stat-label">${label}</div><div class="stat-value">${value}</div></div>
      </div>`).join('');
    $('stats').hidden = false;
  }

  // A course card turns on by itself once QUIZZES has its id
  const ready = GE_COURSES.filter(c => QUIZZES[c.id]).length;
  $('library-note').textContent = `${GE_COURSES.length} courses · ${ready ? ready + ' with quizzes' : 'quizzes coming soon'}`;

  $('course-grid').innerHTML = GE_COURSES.map(c => {
    const quiz = QUIZZES[c.id];
    return `
      <article class="card course-card">
        <div class="course-top"><span class="chip chip-green">${c.code}</span><span>${quiz ? quiz.questions.length + ' items' : 'Coming soon'}</span></div>
        <h3>${c.title}</h3>
        ${quiz ? `<a href="quiz.html?id=${c.id}" class="btn btn-primary btn-sm">Start quiz</a>` : ''}
      </article>`;
  }).join('');
})();
