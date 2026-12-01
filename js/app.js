/* =========================================================
   IskoQuiz core (loaded on every page)
   1. Accounts and storage   2. Progress math   3. Shared layout
   Front end only: accounts live in this browser's localStorage.
   ========================================================= */

/* ---------- 1. Accounts and storage ---------- */
const USERS_KEY = 'iskoquiz.users';
const SESSION_KEY = 'iskoquiz.session';
const CVSU_EMAIL = /^[a-z0-9._%+-]+@cvsu\.edu\.ph$/;

const $ = id => document.getElementById(id);
const allUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
const currentUser = () => allUsers()[localStorage.getItem(SESSION_KEY)] || null;

function saveUser(user) {
  const users = allUsers();
  users[user.email] = user;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function newUser(name, email, hash) {
  return {
    name, email, hash, code: makeCode(), joined: todayKey(),
    days: [], bestStreak: 0, bests: {}, quizzesTaken: 0, quizzesMade: 0, challenges: [],
  };
}

// Unique challenge code per account, e.g. ISKO-4821
function makeCode() {
  const used = Object.values(allUsers()).map(u => u.code);
  let code;
  do code = 'ISKO-' + Math.floor(1000 + Math.random() * 9000); while (used.includes(code));
  return code;
}

async function hashPassword(email, password) {
  const bytes = new TextEncoder().encode(email + ':' + password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Pages that need an account call this first
function requireLogin() {
  const user = currentUser();
  if (!user) location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search));
  return user;
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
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

// Call when a quiz ends: updates best score, streak and counts
function recordResult(subject, percent) {
  const user = currentUser();
  user.quizzesTaken++;
  user.bests[subject] = Math.max(user.bests[subject] || 0, percent);
  if (!user.days.includes(todayKey())) user.days.push(todayKey());
  user.bestStreak = Math.max(user.bestStreak, currentStreak(user.days));
  saveUser(user);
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
};

const NAV = [
  { id: 'home', href: 'index.html', label: 'Home' },
  { id: 'library', href: 'index.html#library', label: 'Library' },
  { id: 'create', href: 'create.html', label: 'Create' },
  { id: 'progress', href: 'progress.html', label: 'Progress' },
  { id: 'challenge', href: 'challenge.html', label: 'Challenge' },
];

// Escape text before putting it in HTML (names, subjects typed by users)
const esc = text => String(text).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const initials = name => name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();

function renderLayout() {
  const page = document.body.dataset.nav;
  const user = currentUser();
  const isAuthPage = document.body.dataset.page === 'login';
  const current = id => (id === page ? ' class="active" aria-current="page"' : '');

  const right = isAuthPage ? ''
    : user ? `<a href="progress.html" class="avatar" title="${esc(user.name)}" aria-label="Your profile">${esc(initials(user.name))}</a>`
    : '<a href="login.html" class="btn btn-primary btn-sm">Log in</a>';

  document.body.insertAdjacentHTML('afterbegin', `
    <header class="site-header">
      <div class="container header-inner">
        <a href="index.html" class="logo"><img src="img/logo.png" alt="IskoQuiz home"></a>
        ${isAuthPage ? '' : `<nav class="nav-links" aria-label="Main menu">${NAV.map(n => `<a href="${n.href}"${current(n.id)}>${n.label}</a>`).join('')}</nav>`}
        ${right}
      </div>
    </header>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="container site-footer">
      <span>&copy; ${new Date().getFullYear()} IskoQuiz &middot; Cavite State University</span>
      <nav aria-label="Footer"><a href="#">About</a><a href="#">Help</a><a href="#">Contact</a></nav>
    </footer>
    ${isAuthPage ? '' : `<nav class="tabbar" aria-label="Main menu">${NAV.map(n =>
      `<a href="${n.href}" aria-label="${n.label}" title="${n.label}"${current(n.id)}>${icon(ICONS[n.id])}</a>`).join('')}</nav>`}`);
}

renderLayout();
