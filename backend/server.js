/* =========================================================
   IskoQuiz backend
   /api/auth/...       register, log in, log out          (auth.js)
   /api/me, attempts, materials, banks, challenge, migrate (records.js)
   POST /api/extract   PDF file in, text out
   POST /api/generate  off unless ENABLE_AI=true in .env
   It also opens the website at http://localhost:3000
   ========================================================= */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });

const express = require('express');
const multer = require('multer');
const { readPdf } = require('./pdf');
const { authRouter, findUser, requireUser } = require('./auth');
const { recordsRouter } = require('./records');
const { makeError } = require('./errors');

const PORT = process.env.PORT || 3000;
const MAX_FILE_MB = 10;
const MAX_NOTES = 100000; // characters
const AI_ON = process.env.ENABLE_AI === 'true';
const TYPES = ['reviewer', 'mc', 'tf', 'id', 'flashcards'];

const app = express();

/* ---------- 0. Accounts and records ---------- */
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  next();
});

// Only our own pages may change data
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store'); // private data is never cached
  const origin = req.get('origin');
  const isRead = req.method === 'GET' || req.method === 'HEAD';
  if (!isRead && origin && origin !== `http://${req.host}` && origin !== `https://${req.host}`) {
    throw makeError(403, 'Open the website at its own address, then try again.');
  }
  next();
});

app.use('/api/auth', express.json({ limit: '10kb' }), authRouter);
app.use('/api', findUser);
app.use('/api', (req, res, next) => {
  // Strangers can only read. Big requests are not even opened without a login.
  if (!req.user && req.method !== 'GET') throw makeError(401, 'Please log in first.');
  next();
}, express.json({ limit: '8mb' }));

/* ---------- 1. PDF to text ---------- */
const upload = multer({
  storage: multer.memoryStorage(), // the PDF is never saved on the computer
  limits: { fileSize: MAX_FILE_MB * 1024 * 1024, files: 1 },
  fileFilter(req, file, done) {
    if (file.mimetype === 'application/pdf') done(null, true);
    else done(makeError(400, 'Only PDF files are accepted.'));
  },
});

app.post('/api/extract', requireUser, upload.single('pdf'), async (req, res) => {
  if (!req.file) throw makeError(400, 'Choose a PDF file first.');
  res.json(await readPdf(req.file.buffer));
});

/* ---------- 2. Notes to study material ---------- */
app.post('/api/generate', requireUser, async (req, res) => {
  if (!AI_ON) throw makeError(503, 'AI generation is turned off. Use "Make it myself" or import a question bank instead.');
  const { notes, subject, items, types } = req.body || {};

  if (typeof notes !== 'string' || notes.trim().length < 50) throw makeError(400, 'Your notes are too short. Add at least 50 characters.');
  if (notes.length > MAX_NOTES) throw makeError(400, `Your notes are too long. The limit is ${MAX_NOTES.toLocaleString()} characters.`);
  if (typeof subject !== 'string' || !subject.trim()) throw makeError(400, 'Type the subject of your notes.');
  if (!Number.isInteger(items) || items < 1 || items > 50) throw makeError(400, 'Choose from 1 to 50 items.');
  if (!Array.isArray(types) || !types.length || !types.every(type => TYPES.includes(type))) throw makeError(400, 'Choose what to generate.');

  const { generateMaterial } = require('./ai'); // only loaded when AI is on
  res.json(await generateMaterial({ notes, subject, items, types }));
});

app.use('/api', recordsRouter);

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'That backend address does not exist.' });
});

/* ---------- 3. The website itself ---------- */
// Only these files are shared, so backend/.env stays private
const WEBSITE = path.join(__dirname, '..');
const PUBLIC_FILES = [
  'index.html', 'library.html', 'reviewer.html', 'create.html', 'quiz.html', 'progress.html',
  'challenge.html', 'about.html', 'contact.html', 'login.html', 'subject.html', 'style.css', 'js', 'img',
  'question-banks', 'IskoQuiz_GE_question_bank.json',
];
app.get('/', (req, res) => res.sendFile(path.join(WEBSITE, 'index.html')));
PUBLIC_FILES.forEach(name => app.use('/' + name, express.static(path.join(WEBSITE, name))));

/* ---------- 4. Every error ends up here ---------- */
app.use((error, req, res, next) => {
  if (error.showToStudent) return res.status(error.status).json({ error: error.message });
  if (error.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: `That PDF is too big. The limit is ${MAX_FILE_MB} MB.` });
  if (error.status === 413) return res.status(413).json({ error: 'That is too big to send.' });
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'The request was not valid.' });
  console.error(error);
  res.status(error.status || 500).json({ error: 'Something went wrong in the backend.' });
});

// "localhost" means only this computer can open it
app.listen(PORT, 'localhost', error => {
  if (error) console.error(`Could not start. Is port ${PORT} already in use? (${error.message})`);
  else console.log(`IskoQuiz is running at http://localhost:${PORT}`);
});
