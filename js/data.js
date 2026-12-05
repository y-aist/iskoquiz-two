/* =========================================================
   IskoQuiz data
   GE_COURSES drives the Library. QUIZZES and GE_REVIEWERS stay
   empty until the team adds real content.
   ========================================================= */

const GE_COURSES = [
  { id: 'GNED01', code: 'GNED 01', title: 'Art Appreciation' },
  { id: 'GNED02', code: 'GNED 02', title: 'Ethics' },
  { id: 'GNED03', code: 'GNED 03', title: 'Mathematics in the Modern World' },
  { id: 'GNED04', code: 'GNED 04', title: 'Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas' },
  { id: 'GNED05', code: 'GNED 05', title: 'Purposive Communication' },
  { id: 'GNED06', code: 'GNED 06', title: 'Science, Technology, and Society' },
  { id: 'GNED07', code: 'GNED 07', title: 'The Contemporary World' },
  { id: 'GNED08', code: 'GNED 08', title: 'Understanding the Self' },
  { id: 'GNED09', code: 'GNED 09', title: 'Life and Works of Rizal' },
  { id: 'GNED10', code: 'GNED 10', title: 'Gender and Society' },
  { id: 'GNED11', code: 'GNED 11', title: 'Kontekstwalisadong Komunikasyon sa Filipino' },
  { id: 'GNED12', code: 'GNED 12', title: 'Dalumat ng/sa Filipino' },
  { id: 'GNED14', code: 'GNED 14', title: 'Panitikang Panlipunan' },
];

/* Question bank files that every student gets.
   To add one: put the .json file in the question-banks folder, then add its name here, e.g.
   'question-banks/my-file.json' */
const QUESTION_BANKS = [
  'IskoQuiz_GE_question_bank.json',
];

/* Add a quiz later like this. Its course card turns on automatically.
QUIZZES.GNED02 = {
  title: 'Chapter 1: Introduction to Ethics',
  questions: [
    { q: 'Question text?', options: ['A', 'B', 'C', 'D'], answer: 1, explain: 'Why B is right.' },
  ],
};
*/
const QUIZZES = {};

/* Pre-made GE reviewers (empty for now, the team will write these).
   One entry per topic. It shows under its course in the Library by itself.
   Use the same format for every entry:
GE_REVIEWERS.push({
  id: 'ge-GNED02-1',             // must be unique, starts with ge-
  source: 'ge',
  courseId: 'GNED02',            // must match an id in GE_COURSES
  subject: 'GNED 02 – Ethics',
  title: 'Topic name',
  sections: [
    {
      heading: 'Concept name',
      explanation: 'Simple explanation of the concept.',
      points: ['Important note 1', 'Important note 2'],
      examples: ['Situation that shows the concept in real life.'],
    },
  ],
  questions: [
    { type: 'mc', q: 'Question?', options: ['A', 'B', 'C', 'D'], answer: 0, explain: 'Why.' },
    { type: 'tf', q: 'Statement.', options: ['True', 'False'], answer: 1, explain: 'Why.' },
    { type: 'id', q: 'Question?', options: [], answer: 'exact answer', explain: 'Why.' },
  ],
  flashcards: [{ front: 'Term', back: 'Meaning' }],
});
*/
const GE_REVIEWERS = [];
