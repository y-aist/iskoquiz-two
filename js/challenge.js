/* Challenge: compare your best scores with a friend's account in this browser */
(() => {
  const user = requireLogin();
  if (!user) return;

  $('challenge-code').textContent = user.code;

  // Best quiz to show off (or a nudge for new accounts)
  const [subject, pct] = Object.entries(user.bests).sort((a, b) => b[1] - a[1])[0] || [];
  $('quiz-info').innerHTML = subject
    ? `<div><div class="muted small">Your best quiz</div><strong>${esc(subject)}</strong></div><span>Score to beat: <strong>${pct}%</strong></span>`
    : '<span class="muted">Finish a quiz first so your friend has a score to beat.</span>';

  $('copy-btn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(user.code); $('copy-btn').textContent = 'Copied!'; }
    catch (error) { $('copy-btn').textContent = 'Not allowed'; }
    setTimeout(() => { $('copy-btn').textContent = 'Copy code'; }, 2000);
  });

  // Join with a friend's code: one result for every subject you both have a best score in
  $('join-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('join-code');
    const code = input.value.trim().toUpperCase();
    const friend = Object.values(allUsers()).find(other => other.code === code);
    const shared = friend ? Object.keys(user.bests).filter(name => Object.hasOwn(friend.bests, name)) : [];
    const error = !/^ISKO-\d{4}$/.test(code) ? 'Codes look like ISKO-1234.'
      : code === user.code ? "That's your own code. Send it to a friend instead."
      : !friend ? 'No account in this browser has that code.'
      : !shared.length ? `You and ${friend.name} have no subject in common yet. Finish the same quiz first.` : '';

    input.setAttribute('aria-invalid', Boolean(error));
    $('join-msg').className = 'form-msg ' + (error ? 'error' : 'ok');
    $('join-msg').textContent = error || `Compared ${countText(shared.length, 'subject')} with ${friend.name}.`;
    if (error) return;

    const results = shared.map(name => ({
      quiz: name, you: user.bests[name], friend: { name: friend.name, score: friend.bests[name] },
      won: user.bests[name] > friend.bests[name],
    }));
    user.challenges = [...results, ...user.challenges.filter(c => c.friend.name !== friend.name)];
    saveUser(user);
    showResults();
  });

  // Past results: { quiz, you, friend: { name, score }, won }
  function showResults() {
    $('results').innerHTML = user.challenges.length
      ? user.challenges.map(c => {
        const label = c.won ? 'You won' : c.you === c.friend.score ? 'Tie' : 'You lost';
        return `
        <div class="section-head"><strong>${esc(c.quiz)}</strong><span class="chip ${c.won ? 'chip-win' : 'chip-lose'}">${label}</span></div>
        <div class="versus">
          <div class="player${c.won ? ' winner' : ''}"><span class="avatar lg">${esc(initials(user.name))}</span><strong>You</strong><span class="score">${c.you}%</span></div>
          <div class="vs">VS</div>
          <div class="player${c.you < c.friend.score ? ' winner' : ''}"><span class="avatar lg blue">${esc(initials(c.friend.name))}</span><strong>${esc(c.friend.name)}</strong><span class="score">${c.friend.score}%</span></div>
        </div>`;
      }).join('')
      : '<p class="empty">No challenges yet. Enter a classmate\'s code to start one.</p>';
  }
  showResults();
})();
