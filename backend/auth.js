/* Accounts: register, log in, log out, and "who is asking?" */
const crypto = require('crypto');
const { promisify } = require('util');
const express = require('express');
const { db } = require('./db');
const { makeError } = require('./errors');
const { checkEmail, checkPassword, checkName } = require('./validate');

const scrypt = promisify(crypto.scrypt);
const COOKIE = 'iskoquiz_session';
const SESSION_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

/* ---------- Passwords: only a salted scrypt hash is stored ---------- */
const SCRYPT = { N: 16384, r: 8, p: 5 };

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password, salt, 32, SCRYPT);
  return `${salt.toString('hex')}:${hash.toString('hex')}`;
}

async function passwordMatches(password, stored) {
  const [salt, hash] = stored.split(':').map(part => Buffer.from(part, 'hex'));
  return crypto.timingSafeEqual(hash, await scrypt(password, salt, 32, SCRYPT));
}

// Checked when the email does not exist, so both cases take the same time
const fakeHash = hashPassword(crypto.randomBytes(16).toString('hex'));

/* ---------- Too many tries ---------- */
function makeLimiter(max, minutes) {
  const tries = new Map();
  setInterval(() => tries.clear(), minutes * 60 * 1000).unref();
  const addTry = key => {
    const count = (tries.get(key) || 0) + 1;
    tries.set(key, count);
    if (count > max) throw makeError(429, `Too many tries. Wait ${minutes} minutes, then try again.`);
  };
  addTry.reset = key => tries.delete(key);
  return addTry;
}
const limitByAddress = makeLimiter(200, 15);
const limitByAccount = makeLimiter(10, 15);

/* ---------- Sessions ---------- */
const hashToken = token => crypto.createHash('sha256').update(token).digest('hex');
const cookieOptions = {
  httpOnly: true,                                 // JavaScript cannot read it
  sameSite: 'lax',                                // other websites cannot use it
  secure: process.env.COOKIE_SECURE === 'true',   // turn on when the website uses https
  path: '/',
};

function readToken(req) {
  const cookies = (req.headers.cookie || '').split(';').map(part => part.trim());
  const found = cookies.find(part => part.startsWith(COOKIE + '='));
  return found ? found.slice(COOKIE.length + 1) : '';
}

function startSession(req, res, userId) {
  endSession(req); // a new login replaces the old one in this browser
  db.prepare('DELETE FROM sessions WHERE expires < ?').run(Date.now());
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires) VALUES (?, ?, ?)')
    .run(hashToken(token), userId, Date.now() + SESSION_DAYS * DAY);
  res.cookie(COOKIE, token, { ...cookieOptions, maxAge: SESSION_DAYS * DAY });
}

function endSession(req) {
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(readToken(req)));
}

// Sets req.user for every API request (null when not logged in)
function findUser(req, res, next) {
  req.user = db.prepare(`SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires > ?`).get(hashToken(readToken(req)), Date.now()) || null;
  next();
}

function requireUser(req, res, next) {
  if (!req.user) throw makeError(401, 'Please log in first.');
  next();
}

/* ---------- Routes ---------- */
const router = express.Router();

function newCode() {
  for (let i = 0; i < 500; i++) {
    const code = 'ISKO-' + crypto.randomInt(1000, 10000);
    if (!db.prepare('SELECT 1 FROM users WHERE code = ?').get(code)) return code;
  }
  throw makeError(503, 'No more challenge codes are available.');
}

router.post('/register', async (req, res) => {
  limitByAddress(req.ip);
  const body = req.body || {};
  const name = checkName(body.name);
  const email = checkEmail(body.email);
  const hash = await hashPassword(checkPassword(body.password));
  const progress = { days: [], bestStreak: 0, bests: {}, quizzesTaken: 0, quizzesMade: 0 };

  const result = db.prepare(`INSERT INTO users (email, name, password_hash, code, joined, progress)
    VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (email) DO NOTHING`)
    .run(email, name, hash, newCode(), new Date().toISOString().slice(0, 10), JSON.stringify(progress));
  if (!result.changes) throw makeError(409, 'That email already has an account. Log in instead.');

  startSession(req, res, result.lastInsertRowid);
  res.status(201).json({ ok: true });
});

router.post('/login', async (req, res) => {
  limitByAddress(req.ip);
  const body = req.body || {};
  const email = checkEmail(body.email);
  if (typeof body.password !== 'string' || body.password.length > 200) throw makeError(401, 'Wrong email or password.');
  limitByAccount(req.ip + email);

  const user = db.prepare('SELECT id, password_hash FROM users WHERE email = ?').get(email);
  const matches = await passwordMatches(body.password, user ? user.password_hash : await fakeHash);
  if (!user || !matches) throw makeError(401, 'Wrong email or password.');
  limitByAccount.reset(req.ip + email);

  startSession(req, res, user.id);
  res.json({ ok: true });
});

router.post('/logout', (req, res) => {
  endSession(req);
  res.clearCookie(COOKIE, cookieOptions);
  res.json({ ok: true });
});

module.exports = { authRouter: router, findUser, requireUser, makeLimiter };
