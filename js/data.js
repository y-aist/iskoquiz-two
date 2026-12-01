/* =========================================================
   IskoQuiz data
   GE_COURSES drives the Library. QUIZZES stays empty until
   the team adds real questions.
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

/* Add a quiz later like this. Its course card turns on automatically.
QUIZZES.GNED02 = {
  title: 'Chapter 1: Introduction to Ethics',
  questions: [
    { q: 'Question text?', options: ['A', 'B', 'C', 'D'], answer: 1, explain: 'Why B is right.' },
  ],
};
*/
const QUIZZES = {};
