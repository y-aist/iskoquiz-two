/* Checks everything the website sends.
   Each function returns a clean copy with only the known fields, or throws an error. */
const { makeError } = require('./errors');

const fail = message => { throw makeError(400, message); };

function text(value, name, max, { optional = false } = {}) {
  if (optional && (value === undefined || value === null)) return '';
  if (typeof value !== 'string') fail(`${name} must be text.`);
  const clean = value.trim();
  if (!clean && !optional) fail(`${name} is missing.`);
  if (clean.length > max) fail(`${name} is too long. The limit is ${max} characters.`);
  return clean;
}

function list(value, name, max) {
  if (!Array.isArray(value)) fail(`${name} must be a list.`);
  if (value.length > max) fail(`${name} has too many items. The limit is ${max}.`);
  return value;
}

function object(value, name) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(`${name} is not valid.`);
  return value;
}

function whole(value, name, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) fail(`${name} is not valid.`);
  return value;
}

function oneOf(value, name, choices) {
  if (!choices.includes(value)) fail(`${name} is not valid.`);
  return value;
}

/* ---------- Accounts ---------- */
const CVSU_EMAIL = /^[a-z0-9._%+-]+@cvsu\.edu\.ph$/;

function checkEmail(value) {
  const email = text(value, 'Email', 120).toLowerCase();
  if (!CVSU_EMAIL.test(email)) fail('Use your CvSU email (ends with @cvsu.edu.ph).');
  return email;
}

// Passwords are not trimmed: spaces are allowed
function checkPassword(value) {
  if (typeof value !== 'string' || value.length < 8) fail('Password needs at least 8 characters.');
  if (value.length > 200) fail('Password is too long.');
  return value;
}

function checkName(value) {
  const name = text(value, 'Name', 80);
  if (name.length < 2) fail('Enter your full name.');
  return name;
}

/* ---------- Progress ---------- */
function checkDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))
    || new Date(value).toISOString().slice(0, 10) !== value) fail('The date is not valid.');
  return value;
}

// The student's own date can be one day ahead or behind the server's
function checkToday(value) {
  const day = checkDay(value);
  if (Math.abs(Date.parse(day) - Date.now()) > 2 * 24 * 60 * 60 * 1000) fail('The date is not valid.');
  return day;
}

function checkAttempt(value) {
  const item = object(value, 'Attempt');
  const total = whole(item.total, 'Total', 1, 2000);
  const score = whole(item.score, 'Score', 0, total);
  return {
    key: text(item.key, 'Quiz', 600),
    subject: text(item.subject, 'Subject', 300),
    title: text(item.title, 'Title', 500),
    mode: oneOf(item.mode, 'Mode', ['quiz', 'timed']),
    score, total,
    percent: Math.round((score / total) * 100), // never trust a percent from the browser
  };
}

/* ---------- Reviewers ---------- */
const checkId = value => {
  if (typeof value !== 'string' || !/^[\w-]{1,40}$/.test(value)) fail('The id is not valid.');
  return value;
};

function checkMaterial(value) {
  const item = object(value, 'Reviewer');
  return {
    id: checkId(item.id),
    source: oneOf(item.source, 'Source', ['user', 'ai']),
    title: text(item.title, 'Title', 300),
    subject: text(item.subject, 'Subject', 300),
    sections: list(item.sections, 'Topics', 200).map(section => ({
      heading: text(object(section, 'Topic').heading, 'Topic heading', 500),
      points: list(section.points, 'Key points', 500).map(point => text(point, 'Key point', 5000)),
    })),
    questions: list(item.questions, 'Questions', 500).map(checkMaterialQuestion),
    flashcards: list(item.flashcards, 'Flashcards', 500).map(card => ({
      front: text(object(card, 'Flashcard').front, 'Flashcard front', 5000),
      back: text(card.back, 'Flashcard back', 5000),
    })),
  };
}

function checkMaterialQuestion(value) {
  const item = object(value, 'Question');
  const type = oneOf(item.type, 'Question type', ['mc', 'tf', 'id']);
  const options = type === 'id' ? [] : list(item.options, 'Choices', 10).map(option => text(option, 'Choice', 2000));
  if (type !== 'id' && options.length < 2) fail('A question needs at least 2 choices.');
  return {
    type, options,
    q: text(item.q, 'Question', 5000),
    answer: type === 'id' ? text(item.answer, 'Answer', 2000) : whole(item.answer, 'Answer', 0, options.length - 1),
    explain: text(item.explain, 'Explanation', 5000, { optional: true }),
  };
}

/* ---------- Question banks ---------- */
function checkBank(value) {
  const bank = object(value, 'Question bank');
  const questions = list(bank.questions, 'Questions', 5000).map((question, i) => {
    const item = object(question, `Question ${i + 1}`);
    const options = list(item.options, `Choices of question ${i + 1}`, 4).map(option => text(option, `A choice of question ${i + 1}`, 2000));
    if (new Set(options).size !== 4) fail(`Question ${i + 1} needs 4 different choices.`);
    return {
      subject: text(item.subject, 'Subject', 200),
      topic: text(item.topic, 'Topic', 200),
      questionType: oneOf(item.questionType, 'Question type', ['knowledge', 'situational', 'analysis']),
      type: 'mc',
      q: text(item.q, 'Question', 5000),
      options,
      answer: whole(item.answer, 'Answer', 0, 3),
      explain: text(item.explain, 'Explanation', 5000),
      source: text(item.source, 'Source', 500, { optional: true }),
    };
  });
  if (!questions.length) fail('The question bank is empty.');
  return { fileName: text(bank.fileName, 'File name', 255), questions };
}

module.exports = {
  object, list, whole, text, checkEmail, checkPassword, checkName, checkDay, checkToday,
  checkAttempt, checkId, checkMaterial, checkBank,
};
