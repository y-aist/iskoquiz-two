/* =========================================================
   Saved study materials (reviewers, quizzes, flashcards)
   Saved by the backend. Only the logged-in account's materials are here.

   One material looks like this:
   { id, source, title, subject, updated,
     sections:   [{ heading, points: [] }],
     questions:  [{ type: 'mc' | 'tf' | 'id', q, options: [], answer, explain }],
     flashcards: [{ front, back }] }

   answer is a position (0, 1, 2...) for mc and tf, and text for id.
   source is 'user' (made by hand), 'ai' (made from notes) or 'ge' (from data.js).
   ========================================================= */
const SOURCE_LABELS = { ge: 'GE Subject', user: 'My Reviewer', ai: 'AI-Generated' };

// Only the logged-in account's materials, newest first
function myMaterials() {
  return [...account.materials].sort((a, b) => b.updated - a.updated);
}

// Looks in the GE reviewers first, then in the account's own materials
function findMaterial(id) {
  return [...GE_REVIEWERS, ...myMaterials()].find(material => material.id === id);
}

// Adds a new material, or replaces the old version. Throws an error if it was not saved.
async function saveMaterial(material) {
  const saved = (await api('PUT', '/materials/' + encodeURIComponent(material.id), material)).material;
  account.materials = [...account.materials.filter(item => item.id !== saved.id), saved];
}

async function deleteMaterial(id) {
  await api('DELETE', '/materials/' + encodeURIComponent(id));
  account.materials = account.materials.filter(material => material.id !== id);
}

// A new empty material for the logged-in account
function blankMaterial(source) {
  return {
    id: 'm' + Date.now(), source,
    title: '', subject: '', sections: [], questions: [], flashcards: [],
  };
}

// 1 question, 2 questions
const countText = (number, word) => `${number} ${word}${number === 1 ? '' : 's'}`;

// e.g. "3 topics · 10 questions · 5 flashcards"
function describeMaterial(material) {
  const parts = [];
  if (material.sections.length) parts.push(countText(material.sections.length, 'topic'));
  if (material.questions.length) parts.push(countText(material.questions.length, 'question'));
  if (material.flashcards.length) parts.push(countText(material.flashcards.length, 'flashcard'));
  return parts.join(' · ') || 'Empty';
}
