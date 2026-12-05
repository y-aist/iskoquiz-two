/* Challenge: every account has its own code, link and results */
(async () => {
  await ready;
  const user = requireLogin();
  if (!user) return;

  const link = `iskoquiz.app/c/${user.code}`;
  $('challenge-code').textContent = user.code;
  $('challenge-link').value = link;

  // Best quiz to show off (or a nudge for new accounts)
  const [subject, pct] = Object.entries(user.bests).sort((a, b) => b[1] - a[1])[0] || [];
  $('quiz-info').innerHTML = subject
    ? `<div><div class="muted small">Your best quiz</div><strong>${esc(subject)}</strong></div><span>Score to beat: <strong>${pct}%</strong></span>`
    : '<span class="muted">Finish a quiz first so your friend has a score to beat.</span>';

  $('copy-btn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(link); }
    catch { $('challenge-link').select(); document.execCommand('copy'); }
    $('copy-btn').textContent = 'Copied!';
    setTimeout(() => { $('copy-btn').textContent = 'Copy link'; }, 2000);
  });

  // Join with a friend's code
  $('join-form').addEventListener('submit', async e => {
    e.preventDefault();
    const input = $('join-code');
    const code = input.value.trim().toUpperCase();
    let friend;
    let error = !/^ISKO-\d{4}$/.test(code) ? 'Codes look like ISKO-1234.'
      : code === user.code ? "That's your own code. Send it to a friend instead." : '';
    if (!error) {
      try { friend = await api('POST', '/challenge/find', { code }); } catch (problem) { error = problem.message; }
    }

    input.setAttribute('aria-invalid', Boolean(error));
    $('join-msg').className = 'form-msg ' + (error ? 'error' : 'ok');
    $('join-msg').textContent = error || `Found ${friend.name}! Head-to-head quizzes open once GE quizzes are added.`;
  });

  // Past results: { quiz, you, friend: { name, score }, won }
  $('results').innerHTML = user.challenges.length
    ? user.challenges.map(c => `
        <div class="section-head"><strong>${esc(c.quiz)}</strong><span class="chip ${c.won ? 'chip-win' : 'chip-lose'}">${c.won ? 'You won' : 'You lost'}</span></div>
        <div class="versus">
          <div class="player${c.won ? ' winner' : ''}"><span class="avatar lg">${esc(initials(user.name))}</span><strong>You</strong><span class="score">${c.you}%</span></div>
          <div class="vs">VS</div>
          <div class="player${c.won ? '' : ' winner'}"><span class="avatar lg blue">${esc(initials(c.friend.name))}</span><strong>${esc(c.friend.name)}</strong><span class="score">${c.friend.score}%</span></div>
        </div>`).join('')
    : '<p class="empty">No challenges yet. Send your code to a classmate to start one.</p>';
})();
