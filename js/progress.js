/* My Progress: everything here is read from the logged-in account */
(async () => {
  await ready;
  const user = requireLogin();
  if (!user) return;

  // Profile
  $('profile-avatar').textContent = initials(user.name);
  $('profile-name').textContent = user.name;
  $('profile-email').textContent = user.email;
  $('logout-btn').addEventListener('click', logout);

  // Streak + this week (Mon to Sun)
  const streak = currentStreak(user.days);
  $('streak-count').textContent = `${streak} ${streak === 1 ? 'day' : 'days'}`;
  const monday = new Date();
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  $('week').innerHTML = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    const done = user.days.includes(todayKey(day));
    return `<div class="day"><span class="day-dot${done ? ' done' : ''}">${done ? icon(ICONS.check) : ''}</span>${label}</div>`;
  }).join('');

  // Badges
  $('badge-count').textContent = `${earnedBadges(user).length} of ${BADGES.length} earned`;
  $('badges').innerHTML = BADGES.map(b => {
    const earned = b.earned(user);
    return `
      <div class="badge${earned ? ' earned' : ''}">
        <span class="badge-icon">${icon(earned ? ICONS.medal : ICONS.lock)}</span>
        <span class="badge-name">${b.name}</span><span class="badge-how">${b.how}</span>
      </div>`;
  }).join('');

  // Personal bests, highest first
  const bests = Object.entries(user.bests).sort((a, b) => b[1] - a[1]);
  $('bests').innerHTML = bests.length
    ? bests.map(([subject, pct]) => `
        <div class="best-row">
          <span>${esc(subject)}</span>
          <progress class="best-track" value="${pct}" max="100" aria-label="Best score: ${pct}%"></progress>
          <span class="best-score">${pct}%</span>
        </div>`).join('')
    : '<p class="empty">No scores yet. Finish a quiz and your best score per subject shows up here.</p>';

  // Quiz history, newest first. Accounts made before this feature have no attempts yet.
  const attempts = [...(user.attempts || [])].reverse();
  const SHOWN = 10;
  const average = Math.round(attempts.reduce((sum, a) => sum + a.percent, 0) / attempts.length);
  $('history-note').textContent = attempts.length ? `${attempts.length} ${attempts.length === 1 ? 'attempt' : 'attempts'} · Average ${average}%` : '';

  function renderHistory(list) {
    $('history').innerHTML = list.length
      ? list.map(a => `
          <div class="history-row">
            <div>
              <strong>${esc(a.subject)}</strong>
              <div class="muted small">${esc(a.title)}${a.mode === 'timed' ? ' · Timed' : ''}<br>${new Date(a.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</div>
            </div>
            <span class="best-score">${a.score} / ${a.total}<br><span class="muted small">${a.percent}%</span></span>
          </div>`).join('')
      : '<p class="empty">No attempts yet. Every quiz you finish is listed here.</p>';
  }
  renderHistory(attempts.slice(0, SHOWN));
  $('history-btn').hidden = attempts.length <= SHOWN;
  $('history-btn').addEventListener('click', () => {
    renderHistory(attempts);
    $('history-btn').hidden = true;
  });
})();
