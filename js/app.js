/* =========================================================
   IskoQuiz core (loaded on every page)
   1. Accounts and storage   2. Progress math   3. Shared layout
   Accounts and records are saved by the backend. No passwords are kept here.
   ========================================================= */

/* ---------- 1. Accounts and storage ---------- */
const CVSU_EMAIL = /^[a-z0-9._%+-]+@cvsu\.edu\.ph$/;

const $ = id => document.getElementById(id);

// Sends a request to the backend. Throws an error with a message for the student.
// data is sent as JSON. A FormData (for files) is sent as it is.
async function api(method, address, data) {
  const isForm = data instanceof FormData;
  let response;
  try {
    response = await fetch('/api' + address, {
      method,
      headers: data && !isForm ? { 'Content-Type': 'application/json' } : {},
      body: data && !isForm ? JSON.stringify(data) : data,
    });
  } catch (error) {
    throw new Error('Cannot reach the IskoQuiz backend. Start it, then open the website at http://localhost:3000.');
  }
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) {
    const problem = new Error(answer.error || 'The backend had a problem. Please try again.');
    problem.status = response.status;
    throw problem;
  }
  return answer;
}

// The logged-in student's own data. Pages do "await ready" before using it.
let account = { user: null, materials: [], banks: [] };
let backendOk = true;

const ready = api('GET', '/me')
  .then(data => {
    if (!('user' in data)) throw new Error('This is not the IskoQuiz backend.');
    account = data;
  })
  .catch(() => { backendOk = false; });

const currentUser = () => account.user;

// Pages with class="wait" stay hidden until their scripts are done.
// When we are leaving for another page, they stay hidden so they don't flash.
let leaving = false;
ready.then(() => setTimeout(() => {
  if (!leaving) document.body.classList.remove('wait');
}));

// Pages that need an account call this first
function requireLogin() {
  const user = currentUser();
  if (!user) {
    leaving = true;
    location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search));
  }
  return user;
}

async function logout() {
  try { await api('POST', '/auth/logout'); } catch (error) { return alert(error.message); }
  location.href = 'login.html';
}

/* ---------- 2. Progress math ---------- */
const todayKey = (d = new Date()) => d.toLocaleDateString('en-CA'); // YYYY-MM-DD, local time

// Days in a row with a finished quiz, counting back from today (or yesterday)
function currentStreak(days) {
  const done = new Set(days);
  const d = new Date();
  if (!done.has(todayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (done.has(todayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

const BADGES = [
  { name: 'First Quiz', how: 'Finish any quiz', earned: u => u.quizzesTaken > 0 },
  { name: '3-Day Streak', how: 'Review 3 days in a row', earned: u => u.bestStreak >= 3 },
  { name: 'Note Maker', how: 'Generate a quiz from notes', earned: u => u.quizzesMade > 0 },
  { name: '7-Day Streak', how: 'Review 7 days in a row', earned: u => u.bestStreak >= 7 },
  { name: 'Perfect Score', how: 'Get 100% on a quiz', earned: u => Object.values(u.bests).includes(100) },
  { name: 'Challenger', how: 'Win a friend challenge', earned: u => u.challenges.some(c => c.won) },
];

const earnedBadges = user => BADGES.filter(b => b.earned(user));
const topScore = user => Math.max(0, ...Object.values(user.bests));

// Call when a quiz ends. The backend updates the history, best score, streak and counts.
// attempt is { key, title, mode, score, total }. Returns '' when saved, or the problem.
async function recordResult(subject, attempt, countsAsBest = true) {
  try {
    const result = await api('POST', '/attempts', { ...attempt, subject, countsAsBest, day: todayKey() });
    account.user = result.user;
    return '';
  } catch (error) {
    return error.message;
  }
}

/* ---------- 3. Shared layout (header, footer, phone tab bar) ---------- */
const icon = paths => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

const ICONS = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  library: '<path d="M4 19V5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h14"/>',
  create: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  progress: '<path d="M5 20v-8M12 20V5M19 20v-11"/>',
  challenge: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4.5"/>',
  flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 3"/>',
  medal: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
};

// tab: true means it also shows in the phone tab bar
const NAV = [
  { id: 'home', href: 'index.html', label: 'Home', tab: true },
  { id: 'library', href: 'library.html', label: 'Library', tab: true },
  { id: 'create', href: 'create.html', label: 'Create', tab: true },
  { id: 'progress', href: 'progress.html', label: 'Progress', tab: true },
  { id: 'challenge', href: 'challenge.html', label: 'Challenge', tab: true },
  { id: 'about', href: 'about.html', label: 'About', tab: false },
  { id: 'help', href: 'contact.html', label: 'Help', tab: false },
];

// Escape text before putting it in HTML (names, subjects typed by users)
const esc = text => String(text).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const initials = name => name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();

function renderLayout() {
  const page = document.body.dataset.nav;
  const isAuthPage = document.body.dataset.page === 'login';
  const current = id => (id === page ? ' class="active" aria-current="page"' : '');

  // The avatar or Log in button shows once we know who is logged in
  if (!isAuthPage) ready.then(() => {
    const user = currentUser();
    $('header-user').innerHTML = user ? `<a href="progress.html" class="avatar" title="${esc(user.name)}" aria-label="Your profile">${esc(initials(user.name))}</a>`
      : '<a href="login.html" class="btn btn-primary btn-sm">Log in</a>';
  });

  document.body.insertAdjacentHTML('afterbegin', `
    <header class="site-header">
      <div class="container header-inner">
        <a href="index.html" class="logo"><img src="img/logo.png" alt="IskoQuiz home"></a>
        <nav class="nav-links" id="nav-links" aria-label="Main menu">${NAV.map(n => `<a href="${n.href}"${current(n.id)}>${n.label}</a>`).join('')}</nav>
        <div class="header-right">
          <span id="header-user"></span>
          <button type="button" class="icon-btn menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">${icon(ICONS.menu)}</button>
        </div>
      </div>
    </header>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="container site-footer">
      <span>&copy; ${new Date().getFullYear()} IskoQuiz &middot; Cavite State University</span>
      <nav aria-label="Footer"><a href="about.html">About</a><a href="contact.html">Help</a><a href="contact.html#contact">Contact</a></nav>
    </footer>
    <nav class="tabbar" aria-label="Quick menu">${NAV.filter(n => n.tab).map(n =>
      `<a href="${n.href}" aria-label="${n.label}" title="${n.label}"${current(n.id)}>${icon(ICONS[n.id])}</a>`).join('')}</nav>`);

  // Warn when the pages cannot talk to the backend (file opened directly, or Live Server)
  ready.then(() => {
    if (backendOk) return;
    document.body.insertAdjacentHTML('afterbegin', `
      <div role="alert" style="background:#fff4d6;color:#5a4300;padding:10px 16px;text-align:center;font-size:14px;border-bottom:1px solid #f0d78c">
        IskoQuiz cannot reach its backend, so logging in and saving will not work.
        Start the backend, then open <strong>http://localhost:3000</strong>.
      </div>`);
  });

  // Menu button (phones and tablets)
  $('menu-btn').addEventListener('click', () => {
    const open = $('nav-links').classList.toggle('open');
    $('menu-btn').setAttribute('aria-expanded', open);
    $('menu-btn').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}

renderLayout();
