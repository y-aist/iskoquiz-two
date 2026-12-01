/* My Progress: everything here is read from the logged-in account */
(() => {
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
          <div class="best-track"><div class="best-fill" style="width:${pct}%"></div></div>
          <span class="best-score">${pct}%</span>
        </div>`).join('')
    : '<p class="empty">No scores yet. Finish a quiz and your best score per subject shows up here.</p>';
})();
