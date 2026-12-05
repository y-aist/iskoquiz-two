/* The student's own records: progress, attempts, reviewers and question banks.
   Every query uses req.user.id from the login cookie, never an id sent by the browser. */
const express = require('express');
const { db, transaction } = require('./db');
const { makeError } = require('./errors');
const { makeLimiter, requireUser } = require('./auth');
const check = require('./validate');

const router = express.Router();
const SHOWN_ATTEMPTS = 300; // the newest ones sent to the website. All of them are kept.
const MAX_MATERIALS = 500;
const MAX_BANKS = 50;

/* ---------- Read ---------- */
const readAttempts = userId => db.prepare(`SELECT quiz_key AS key, subject, title, mode, score, total, percent, date
  FROM attempts WHERE user_id = ? ORDER BY date DESC, id DESC LIMIT ?`).all(userId, SHOWN_ATTEMPTS).reverse();

const readMaterials = userId => db.prepare('SELECT data, updated FROM materials WHERE user_id = ?').all(userId)
  .map(row => ({ ...JSON.parse(row.data), updated: row.updated }));

const readBanks = userId => db.prepare('SELECT id, file_name, questions FROM banks WHERE user_id = ?').all(userId)
  .map(row => ({ id: row.id, fileName: row.file_name, questions: JSON.parse(row.questions) }));

const readProgress = userId => JSON.parse(db.prepare('SELECT progress FROM users WHERE id = ?').get(userId).progress);

function saveProgress(userId, progress) {
  db.prepare('UPDATE users SET progress = ? WHERE id = ?').run(JSON.stringify(progress), userId);
}

// Never includes the password hash
const publicUser = user => ({
  name: user.name, email: user.email, code: user.code, joined: user.joined, challenges: [],
  ...readProgress(user.id), attempts: readAttempts(user.id),
});

// Everything the pages need about the logged-in student
router.get('/me', (req, res) => {
  if (!req.user) return res.json({ user: null, materials: [], banks: [] });
  res.json({ user: publicUser(req.user), materials: readMaterials(req.user.id), banks: readBanks(req.user.id) });
});

router.use(requireUser); // everything below needs a login

/* ---------- Attempts ---------- */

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

function addAttempt(userId, attempt, date) {
  db.prepare(`INSERT INTO attempts (user_id, quiz_key, subject, title, mode, score, total, percent, date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(userId, attempt.key, attempt.subject, attempt.title, attempt.mode, attempt.score, attempt.total, attempt.percent, date);
}

function raiseBest(bests, subject, percent) {
  // Object.hasOwn: a subject named "constructor" must not find something else
  const old = Object.hasOwn(bests, subject) ? bests[subject] : 0;
  Object.defineProperty(bests, subject, { value: Math.max(old, percent), enumerable: true, writable: true, configurable: true });
}

router.post('/attempts', (req, res) => {
  const body = check.object(req.body, 'Attempt');
  const attempt = check.checkAttempt(body);
  const day = check.checkToday(body.day);

  transaction(() => {
    const progress = readProgress(req.user.id);
    addAttempt(req.user.id, attempt, Date.now());
    progress.quizzesTaken++;
    if (body.countsAsBest !== false) raiseBest(progress.bests, attempt.subject, attempt.percent);
    if (!progress.days.includes(day)) progress.days.push(day);
    progress.bestStreak = Math.max(progress.bestStreak, longestStreak(progress.days));
    saveProgress(req.user.id, progress);
  });
  res.status(201).json({ user: publicUser(req.user) });
});

/* ---------- Reviewers ---------- */
const countRows = (table, userId) => db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE user_id = ?`).get(userId).n;

function checkSpace(table, userId, max, name) {
  if (countRows(table, userId) >= max) throw makeError(400, `You reached the limit of ${max} ${name}. Delete an old one first.`);
}

router.put('/materials/:id', (req, res) => {
  const material = check.checkMaterial({ ...check.object(req.body, 'Reviewer'), id: req.params.id });
  const isNew = !db.prepare('SELECT 1 FROM materials WHERE user_id = ? AND id = ?').get(req.user.id, material.id);
  if (isNew) checkSpace('materials', req.user.id, MAX_MATERIALS, 'reviewers');

  const updated = Date.now();
  transaction(() => {
    db.prepare(`INSERT INTO materials (user_id, id, updated, data) VALUES (?, ?, ?, ?)
      ON CONFLICT (user_id, id) DO UPDATE SET updated = excluded.updated, data = excluded.data`)
      .run(req.user.id, material.id, updated, JSON.stringify(material));
    if (isNew && material.source === 'ai' && material.questions.length) { // Note Maker badge
      const progress = readProgress(req.user.id);
      progress.quizzesMade++;
      saveProgress(req.user.id, progress);
    }
  });
  res.json({ material: { ...material, updated } });
});

router.delete('/materials/:id', (req, res) => {
  const result = db.prepare('DELETE FROM materials WHERE user_id = ? AND id = ?').run(req.user.id, req.params.id);
  if (!result.changes) throw makeError(404, 'That reviewer was not found.');
  res.json({ ok: true });
});

/* ---------- Question banks ---------- */
function addBank(userId, bank) {
  return db.prepare('INSERT INTO banks (user_id, file_name, questions) VALUES (?, ?, ?)')
    .run(userId, bank.fileName, JSON.stringify(bank.questions)).lastInsertRowid;
}

router.post('/banks', (req, res) => {
  const bank = check.checkBank(req.body);
  checkSpace('banks', req.user.id, MAX_BANKS, 'question banks');
  res.status(201).json({ bank: { id: Number(addBank(req.user.id, bank)), ...bank } });
});

router.delete('/banks/:id', (req, res) => {
  const result = db.prepare('DELETE FROM banks WHERE user_id = ? AND id = ?').run(req.user.id, Number(req.params.id) || 0);
  if (!result.changes) throw makeError(404, 'That question bank was not found.');
  res.json({ ok: true });
});

/* ---------- Challenge: a friend's name from their code ---------- */
const limitCodes = makeLimiter(30, 15);

router.post('/challenge/find', (req, res) => {
  limitCodes(req.user.id);
  const friend = db.prepare('SELECT name FROM users WHERE code = ?').get(check.text((req.body || {}).code, 'Code', 20));
  if (!friend) throw makeError(404, 'No account found with that code.');
  res.json({ name: friend.name });
});

/* ---------- Move old data out of localStorage (safe to run twice) ---------- */
router.post('/migrate', (req, res) => {
  const body = check.object(req.body, 'Old data');
  let skipped = 0;
  const clean = (items, max, checkItem) => check.list(items, 'Old data', max).flatMap(item => {
    try { return [checkItem(item)]; } catch (error) { skipped++; return []; }
  });

  const old = check.object(body.user, 'Old account');
  const days = clean(old.days || [], 4000, check.checkDay);
  const bests = clean(Object.entries(old.bests || {}), 1000, ([subject, percent]) =>
    [check.text(subject, 'Subject', 300), check.whole(percent, 'Score', 0, 100)]);
  const attempts = clean(old.attempts || [], 1000, item =>
    ({ ...check.checkAttempt(item), date: check.whole(item.date, 'Date', 0, Date.now() + 60000) }));
  const materials = clean(body.materials, MAX_MATERIALS, check.checkMaterial);
  const banks = clean(body.banks, MAX_BANKS, check.checkBank);

  transaction(() => {
    const userId = req.user.id;
    const progress = readProgress(userId);
    const count = value => (Number.isInteger(value) && value > 0 && value < 100000 ? value : 0);

    const had = new Set(readAttempts(userId).map(a => a.date + a.key));
    attempts.filter(a => !had.has(a.date + a.key)).forEach(a => addAttempt(userId, a, a.date));

    progress.days = [...new Set([...progress.days, ...days])];
    bests.forEach(([subject, percent]) => raiseBest(progress.bests, subject, percent));
    progress.bestStreak = Math.max(progress.bestStreak, longestStreak(progress.days));
    progress.quizzesTaken = Math.max(progress.quizzesTaken, count(old.quizzesTaken));
    progress.quizzesMade = Math.max(progress.quizzesMade, count(old.quizzesMade));
    saveProgress(userId, progress);

    materials.forEach(material => db.prepare('INSERT OR IGNORE INTO materials (user_id, id, updated, data) VALUES (?, ?, ?, ?)')
      .run(userId, material.id, Date.now(), JSON.stringify(material)));

    const saved = new Set(readBanks(userId).map(bank => JSON.stringify(bank.questions)));
    banks.filter(bank => !saved.has(JSON.stringify(bank.questions))).forEach(bank => addBank(userId, bank));
    if (countRows('materials', userId) > MAX_MATERIALS || countRows('banks', userId) > MAX_BANKS) {
      throw makeError(400, 'There is too much saved data in this account.');
    }
  });
  res.json({ skipped });
});

module.exports = { recordsRouter: router };
