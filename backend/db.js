/* The database: one SQLite file, made automatically the first time.
   SQLite is built into Node.js, so there is nothing else to install. */
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const file = path.resolve(__dirname, process.env.DB_FILE || 'data/iskoquiz.db');
fs.mkdirSync(path.dirname(file), { recursive: true });

const db = new DatabaseSync(file);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 3000;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY,
    email         TEXT NOT NULL UNIQUE,
    name          TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    code          TEXT NOT NULL UNIQUE,   -- challenge code, e.g. ISKO-4821
    joined        TEXT NOT NULL,
    progress      TEXT NOT NULL           -- JSON: days, bestStreak, bests, quizzesTaken, quizzesMade
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,          -- the real token is only in the student's cookie
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires    INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS attempts (
    id       INTEGER PRIMARY KEY,
    user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    quiz_key TEXT NOT NULL,
    subject  TEXT NOT NULL,
    title    TEXT NOT NULL,
    mode     TEXT NOT NULL,
    score    INTEGER NOT NULL,
    total    INTEGER NOT NULL,
    percent  INTEGER NOT NULL,
    date     INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS attempts_by_user ON attempts (user_id, date);

  CREATE TABLE IF NOT EXISTS materials (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    id      TEXT NOT NULL,
    updated INTEGER NOT NULL,
    data    TEXT NOT NULL,                -- JSON: the whole reviewer
    PRIMARY KEY (user_id, id)
  );

  CREATE TABLE IF NOT EXISTS banks (
    id        INTEGER PRIMARY KEY,
    user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    questions TEXT NOT NULL               -- JSON: the list of questions
  );
`);

// Runs work() completely, or not at all if it fails
function transaction(work) {
  db.exec('BEGIN');
  try {
    const result = work();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

module.exports = { db, transaction };
