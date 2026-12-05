/* Log in / Create account with a CvSU email */
(async () => {
  await ready;
  // Only go back to our own pages after login (blocks ?next=https://evil.site)
  const next = new URLSearchParams(location.search).get('next');
  const goNext = () => location.replace(/^[a-z-]+\.html(\?[\w=&%-]*)?$/.test(next || '') ? next : 'progress.html');

  if (currentUser()) {
    leaving = true;
    return goNext();
  }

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

  async function enter(name, email, password, old) {
    if (mode === 'signup') return api('POST', '/auth/register', { name, email, password });
    try {
      await api('POST', '/auth/login', { email, password });
    } catch (problem) {
      // An account from before the backend existed: make it in the database now
      if (!old || problem.status !== 401) throw problem;
      await api('POST', '/auth/register', { name: old.name, email, password }).catch(error => {
        throw error.status === 409 ? problem : error;
      });
    }
  }

  /* ---------- Accounts saved in this browser before the backend existed ---------- */
  const readOld = (key, empty) => {
    try { return JSON.parse(localStorage.getItem(key)) || empty; } catch (error) { return empty; }
  };

  // Only when the old password is right
  async function findOldAccount(email, password) {
    const old = readOld('iskoquiz.users', {})[email];
    if (!old) return null;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email + ':' + password));
    const hash = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
    return old.hash === hash ? old : null;
  }

  // Copies it to the database. The old copy is deleted only if everything was moved.
  async function moveOldData(old) {
    const mine = item => item.owner === old.email;
    const materials = readOld('iskoquiz.materials', []);
    const banks = readOld('iskoquiz.banks', []);
    const { hash, ...user } = old; // the old password hash is never sent
    try {
      const { skipped } = await api('POST', '/migrate', { user, materials: materials.filter(mine), banks: banks.filter(mine) });
      if (skipped) return;
    } catch (error) {
      return console.error('Old data was not moved:', error.message); // tried again at the next login
    }
    const users = readOld('iskoquiz.users', {});
    delete users[old.email];
    localStorage.setItem('iskoquiz.users', JSON.stringify(users));
    localStorage.setItem('iskoquiz.materials', JSON.stringify(materials.filter(item => !mine(item))));
    localStorage.setItem('iskoquiz.banks', JSON.stringify(banks.filter(item => !mine(item))));
    localStorage.removeItem('iskoquiz.session');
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

    msg('');
    $('auth-submit').disabled = true;
    try {
      const old = await findOldAccount(email, password);
      await enter(name, email, password, old);
      if (old) await moveOldData(old);
    } catch (problem) {
      return msg(problem.message);
    } finally {
      $('auth-submit').disabled = false;
    }
    goNext();
  });
})();
