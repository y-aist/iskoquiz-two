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

  $('auth-form').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('name').value.trim();
    const email = $('email').value.trim().toLowerCase();
    const password = $('password').value;
    const users = allUsers();

    if (!CVSU_EMAIL.test(email)) return msg('Use your CvSU email (ends with @cvsu.edu.ph).');
    if (mode === 'signup' && name.length < 2) return msg('Enter your full name.');
    if (mode === 'signup' && password.length < 8) return msg('Password needs at least 8 characters.');
    if (mode === 'signup' && users[email]) return msg('That email already has an account. Log in instead.');

    const hash = await hashPassword(email, password);
    if (mode === 'signup') saveUser(newUser(name, email, hash));
    else if (!users[email] || users[email].hash !== hash) return msg('Wrong email or password.');

    localStorage.setItem(SESSION_KEY, email);
    goNext();
  });
})();
