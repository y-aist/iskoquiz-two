/* =========================================================
   Question bank (pre-made multiple choice questions, no AI)
   1. Check a JSON file   2. Load the banks   3. Group into quizzes

   Questions come from two places:
   - files listed in QUESTION_BANKS (js/data.js), for every student
   - files imported on the Create page, saved by the backend
     for the account that imported them

   One question in a JSON file looks like this (see question-banks/template.json):
   { "subject", "topic", "questionType", "question",
     "choices": { "A", "B", "C", "D" }, "correctAnswer", "explanation", "source" }
   ========================================================= */
const QUESTION_TYPES = {
  knowledge: 'Knowledge-based',
  situational: 'Situational-based',
  analysis: 'Analysis-based',
};
const LETTERS = ['A', 'B', 'C', 'D'];

const cleanText = text => text.replace(/\s+/g, ' ').trim();
const isText = value => typeof value === 'string' && value.trim() !== '';

/* ---------- 1. Check a JSON file ---------- */

// Text of a file -> { questions, errors }. Use the questions only when errors is empty.
function readBank(text) {
  let data;
  text = text.replace(/^﻿/, ''); // invisible mark some editors add
  if (!text.trim()) return { questions: [], errors: ['The file is empty.'] };
  try {
    data = JSON.parse(text);
  } catch (error) {
    return { questions: [], errors: [`This is not valid JSON${errorPlace(error, text)}. Look for a missing comma, quotation mark or bracket.`] };
  }

  const list = Array.isArray(data) ? data : data && data.questions;
  if (!Array.isArray(list)) return { questions: [], errors: ['The file must be a list of questions that starts with [ and ends with ].'] };
  if (!list.length) return { questions: [], errors: ['The file has no questions.'] };

  const questions = [];
  const errors = [];
  list.forEach((item, i) => {
    const problems = questionProblems(item);
    if (problems.length) errors.push(`Question ${i + 1}: ${problems.join(' ')}`);
    else questions.push(tidyQuestion(item));
  });
  return { questions, errors };
}

// " near line 12", when the browser says where the mistake is
function errorPlace(error, text) {
  const line = /line (\d+)/.exec(error.message);
  if (line) return ` near line ${line[1]}`;
  const position = /position (\d+)/.exec(error.message);
  return position ? ` near line ${text.slice(0, Number(position[1])).split('\n').length}` : '';
}

const typeOf = text => text.trim().toLowerCase().replace(/[-\s]based$/, '');

function questionProblems(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return ['Must be written inside { }.'];
  const problems = [];
  ['subject', 'topic', 'question', 'explanation'].forEach(name => {
    if (!isText(item[name])) problems.push(`"${name}" is missing or is not text.`);
  });

  if (!isText(item.questionType) || !Object.keys(QUESTION_TYPES).includes(typeOf(item.questionType))) {
    problems.push('"questionType" must be knowledge, situational or analysis.');
  }

  const choices = item.choices;
  if (!choices || typeof choices !== 'object' || Array.isArray(choices)
    || Object.keys(choices).length !== 4 || !LETTERS.every(letter => letter in choices)) {
    problems.push('"choices" must have exactly A, B, C and D.');
  } else {
    const empty = LETTERS.filter(letter => !isText(choices[letter]));
    if (empty.length) problems.push(`Choice ${empty.join(', ')} is empty or is not text in quotation marks.`);
    else if (new Set(LETTERS.map(letter => cleanText(choices[letter]))).size < 4) problems.push('Two choices are the same.');
  }

  if (!isText(item.correctAnswer) || !LETTERS.includes(item.correctAnswer.trim().toUpperCase())) {
    problems.push('"correctAnswer" must be A, B, C or D.');
  }
  if (item.source !== undefined && typeof item.source !== 'string') problems.push('"source" must be text.');
  return problems;
}

// The shape used by the rest of the website (same as the saved materials)
function tidyQuestion(item) {
  return {
    subject: cleanText(item.subject),
    topic: cleanText(item.topic),
    questionType: typeOf(item.questionType),
    type: 'mc',
    q: item.question.trim(),
    options: LETTERS.map(letter => item.choices[letter].trim()),
    answer: LETTERS.indexOf(item.correctAnswer.trim().toUpperCase()),
    explain: item.explanation.trim(),
    source: (item.source || '').trim(),
  };
}

/* ---------- 2. Load the banks ---------- */

// "GNED 01 - Art Appreciation" -> its entry in GE_COURSES. Other subjects get their own entry.
function findSubject(name) {
  const number = /^GNED\s*0*(\d+)\b/i.exec(name);
  const course = GE_COURSES.find(c => (number
    ? Number(c.code.slice(5)) === Number(number[1])
    : c.title.toLowerCase() === name.toLowerCase()));
  return course || { id: name.toLowerCase(), code: '', title: name };
}

// Same subject, same question and same choices = same question
function questionKey(item) {
  return JSON.stringify([findSubject(item.subject).id, cleanText(item.q), item.options.map(cleanText).sort()]);
}

// Adds only the questions that are not in the list yet. Never replaces one.
function mergeQuestions(list, more) {
  const seen = new Set(list.map(questionKey));
  const added = more.filter(item => {
    const key = questionKey(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return [...list, ...added];
}

// Throws an error if it was not saved
async function saveImportedBank(fileName, questions) {
  account.banks.push((await api('POST', '/banks', { fileName, questions })).bank);
}

async function deleteImportedBank(id) {
  await api('DELETE', '/banks/' + id);
  account.banks = account.banks.filter(bank => bank.id !== id);
}

async function loadBankFile(file) {
  let text;
  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error(response.status);
    text = await response.text();
  } catch (error) {
    const help = location.protocol === 'file:'
      ? 'Open the website at http://localhost:3000 instead of double-clicking the file.'
      : 'Check the file name in js/data.js, then refresh.';
    return { questions: [], errors: [`Could not open ${file}. ${help}`] };
  }
  const { questions, errors } = readBank(text);
  if (!errors.length) return { questions, errors };
  console.error(`Problems in ${file}:`, errors);
  const more = errors.length > 1 ? ` (and ${errors.length - 1} more)` : '';
  return { questions: [], errors: [`${file} was not loaded. ${errors[0]}${more}`] };
}

// The listed files are only downloaded once per page
let listedFiles;

// Every question this student can use -> { questions, errors }
async function loadQuestionBank() {
  if (!listedFiles) listedFiles = Promise.all(QUESTION_BANKS.map(loadBankFile));
  const files = await listedFiles;
  return {
    questions: [...files, ...account.banks].reduce((list, bank) => mergeQuestions(list, bank.questions), []),
    errors: files.flatMap(file => file.errors),
  };
}

/* ---------- 3. Group into quizzes ---------- */

const sameTopic = (a, b) => a.toLowerCase() === b.toLowerCase();

// [{ subject, questions }]
function groupBySubject(questions) {
  const groups = new Map();
  questions.forEach(item => {
    const subject = findSubject(item.subject);
    if (!groups.has(subject.id)) groups.set(subject.id, { subject, questions: [] });
    groups.get(subject.id).questions.push(item);
  });
  return [...groups.values()];
}

// Topic names of one subject, in the order they appear
function topicNames(questions) {
  const names = [];
  questions.forEach(item => {
    if (!names.some(name => sameTopic(name, item.topic))) names.push(item.topic);
  });
  return names;
}

// Leave topic or type empty to include all of them
function pickQuestions(questions, topic, type) {
  return questions.filter(item => (!topic || sameTopic(item.topic, topic)) && (!type || item.questionType === type));
}

const subjectLabel = subject => (subject.code ? `${subject.code} · ${subject.title}` : subject.title);
const quizTitle = (topic, type) => `${topic || 'All topics'} · ${QUESTION_TYPES[type] || 'All types'}`;

// Saved with every attempt, so the best score of one quiz can be found
const bankQuizKey = (subjectId, topic, type) => JSON.stringify([subjectId, (topic || '').toLowerCase(), type || '']);

// Also encodes marks like . and ' so login.html accepts the link and returns here
const urlText = text => encodeURIComponent(text).replace(/[.!'()*~]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
const subjectLink = subjectId => 'subject.html?id=' + urlText(subjectId);

function bankQuizLink(subjectId, topic, type) {
  return 'quiz.html?bank=' + urlText(subjectId) + (topic ? '&topic=' + urlText(topic) : '') + (type ? '&type=' + type : '');
}
