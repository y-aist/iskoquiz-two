/* Log in / Create account with a CvSU email */
(() => {
  // Only go back to our own pages after login (blocks ?next=https://evil.site)
  const next = new URLSearchParams(location.search).get('next');
  const goNext = () => location.replace(/^[a-z-]+\.html(\?[\w=&%-]*)?$/.test(next || '') ? next : 'progress.html');

  if (currentUser()) return goNext();

  let mode = 'login';
  const msg = text => { $('auth-msg').textContent = text; };

  document.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
    mode = btn.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    $('name-field').hidden = mode === 'login';
    $('auth-submit').textContent = mode === 'login' ? 'Log in' : 'Create account';
    $('password').autocomplete = mode === 'login' ? 'current-password' : 'new-password';
    msg('');
  }));

  // Makes a new account, or checks the password of an old one. Returns a problem, or '' when okay.
  async function enter(name, email, password) {
    const users = allUsers();
    const hash = await hashPassword(email, password);
    if (mode === 'signup') {
      if (users[email]) return 'That email already has an account. Log in instead.';
      saveUser({
        name, email, hash, code: newCode(users), joined: todayKey(),
        days: [], bestStreak: 0, bests: {}, quizzesTaken: 0, quizzesMade: 0, attempts: [], challenges: [],
      });
    } else if (!users[email] || users[email].hash !== hash) {
      return 'Wrong email or password.';
    }
    localStorage.setItem('iskoquiz.session', email);
    return '';
  }

  // A challenge code no other account in this browser has, e.g. ISKO-4821
  function newCode(users) {
    const used = Object.values(users).map(user => user.code);
    let code;
    do code = 'ISKO-' + Math.floor(1000 + Math.random() * 9000); while (used.includes(code));
    return code;
  }

  $('auth-form').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('name').value.trim();
    const email = $('email').value.trim().toLowerCase();
    const password = $('password').value;
    if (!CVSU_EMAIL.test(email)) return msg('Use your CvSU email (ends with @cvsu.edu.ph).');
    if (mode === 'signup' && name.length < 2) return msg('Enter your full name.');
    if (mode === 'signup' && password.length < 8) return msg('Password needs at least 8 characters.');
    if (!password) return msg('Type your password.');

    const problem = await enter(name, email, password);
    if (problem) return msg(problem);
    goNext();
  });
})();
