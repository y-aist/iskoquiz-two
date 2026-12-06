/* =========================================================
   IskoQuiz core (loaded on every page)
   1. Accounts and storage   2. Progress math   3. Shared layout
   Front end only: all data is saved in this browser's localStorage.
   ========================================================= */

/* ---------- 1. Accounts and storage ---------- */
// Everything is saved in this browser's localStorage, so it stays after a refresh.
//   iskoquiz.users      { email: user }   accounts, progress and quiz history
//   iskoquiz.session    email of the logged-in student
//   iskoquiz.materials  [material]        saved reviewers (each has an owner)
//   iskoquiz.banks      [bank]            imported question banks (each has an owner)
const CVSU_EMAIL = /^[a-z0-9._%+-]+@cvsu\.edu\.ph$/;

const $ = id => document.getElementById(id);

function load(key, empty) {
  try { return JSON.parse(localStorage.getItem(key)) || empty; } catch (error) { return empty; }
}
const store = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const allUsers = () => load('iskoquiz.users', {});

function currentUser() {
  const user = allUsers()[localStorage.getItem('iskoquiz.session')];
  if (!user) return null;
  user.attempts = user.attempts || []; // accounts from older versions
  user.challenges = user.challenges || [];
  return user;
}

function saveUser(user) {
  const users = allUsers();
  users[user.email] = user;
  store('iskoquiz.users', users);
}

// Only a hash of the password is saved, never the password itself
async function hashPassword(email, password) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email + ':' + password));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Pages that need an account call this first
function requireLogin() {
  const user = currentUser();
  if (!user) location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search));
  return user;
}

function logout() {
  localStorage.removeItem('iskoquiz.session');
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
  { name: 'Note Maker', how: 'Make your own reviewer', earned: u => u.quizzesMade > 0 },
  { name: '7-Day Streak', how: 'Review 7 days in a row', earned: u => u.bestStreak >= 7 },
  { name: 'Perfect Score', how: 'Get 100% on a quiz', earned: u => Object.values(u.bests).includes(100) },
  { name: 'Challenger', how: 'Win a friend challenge', earned: u => u.challenges.some(c => c.won) },
];

const earnedBadges = user => BADGES.filter(b => b.earned(user));
const topScore = user => Math.max(0, ...Object.values(user.bests));

// Longest run of days in a row
function longestStreak(days) {
  let best = 0, run = 0, last = 0;
  [...days].sort().forEach(day => {
    const time = Date.parse(day);
    run = time - last === 24 * 60 * 60 * 1000 ? run + 1 : 1;
    best = Math.max(best, run);
    last = time;
  });
  return best;
}

// Call when a quiz ends: saves the attempt, best score, streak and counts.
// attempt is { key, title, mode, score, total }
function recordResult(subject, attempt, countsAsBest = true) {
  const user = currentUser();
  const percent = Math.round((attempt.score / attempt.total) * 100);
  user.attempts = [...user.attempts, { ...attempt, subject, percent, date: Date.now() }].slice(-300);
  user.quizzesTaken++;
  if (countsAsBest) user.bests[subject] = Math.max(Object.hasOwn(user.bests, subject) ? user.bests[subject] : 0, percent);
  if (!user.days.includes(todayKey())) user.days.push(todayKey());
  user.bestStreak = Math.max(user.bestStreak, longestStreak(user.days));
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
// 1 question, 2 questions
const countText = (number, word) => `${number} ${word}${number === 1 ? '' : 's'}`;
const initials = name => name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();

function renderLayout() {
  const page = document.body.dataset.nav;
  const isAuthPage = document.body.dataset.page === 'login';
  const current = id => (id === page ? ' class="active" aria-current="page"' : '');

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

  // The avatar, or a Log in button
  const user = currentUser();
  if (!isAuthPage) {
    $('header-user').innerHTML = user ? `<a href="progress.html" class="avatar" title="${esc(user.name)}" aria-label="Your profile">${esc(initials(user.name))}</a>`
      : '<a href="login.html" class="btn btn-primary btn-sm">Log in</a>';
  }

  // Menu button (phones and tablets)
  $('menu-btn').addEventListener('click', () => {
    const open = $('nav-links').classList.toggle('open');
    $('menu-btn').setAttribute('aria-expanded', open);
    $('menu-btn').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}

renderLayout();
