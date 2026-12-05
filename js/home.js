/* Home: greeting and account stats */
(async () => {
  await ready;
  const user = currentUser();

  if (user) {
    $('hero-chip').textContent = `Welcome back, ${user.name.split(' ')[0]}!`;
    $('hero-buttons').innerHTML = `
      <a href="create.html" class="btn btn-primary">Create a reviewer</a>
      <a href="library.html" class="btn btn-outline">Open Library</a>`;

    const streak = currentStreak(user.days);
    const stats = [
      ['flame', 'yellow', 'Daily streak', `${streak} ${streak === 1 ? 'day' : 'days'}`],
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
})();
