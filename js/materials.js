/* =========================================================
   Saved study materials (reviewers, quizzes, flashcards)
   Saved in localStorage. Each one has an owner (the email of the account).

   One material looks like this:
   { id, owner, source, title, subject, updated,
     sections:   [{ heading, points: [] }],
     questions:  [{ type: 'mc' | 'tf' | 'id', q, options: [], answer, explain }],
     flashcards: [{ front, back }] }

   answer is a position (0, 1, 2...) for mc and tf, and text for id.
   source is 'user' (made by hand).
   ========================================================= */
const SOURCE_LABELS = { user: 'My Reviewer', ai: 'AI-Generated' }; // 'ai' only for reviewers made by the old AI tool

// Only the logged-in account's materials, newest first
function myMaterials() {
  const user = currentUser();
  return load('iskoquiz.materials', [])
    .filter(material => user && material.owner === user.email)
    .sort((a, b) => b.updated - a.updated);
}

const findMaterial = id => myMaterials().find(material => material.id === id);

// Adds a new material, or replaces the old version
function saveMaterial(material) {
  const user = currentUser();
  const all = load('iskoquiz.materials', []);
  const others = all.filter(item => item.id !== material.id);
  if (others.length === all.length) { // a new one counts for the Note Maker badge
    user.quizzesMade++;
    saveUser(user);
  }
  store('iskoquiz.materials', [...others, { ...material, owner: user.email, updated: Date.now() }]);
}

function deleteMaterial(id) {
  store('iskoquiz.materials', load('iskoquiz.materials', []).filter(material => material.id !== id));
}

// A new empty material for the logged-in account
function blankMaterial(source) {
  return {
    id: 'm' + Date.now(), source,
    title: '', subject: '', sections: [], questions: [], flashcards: [],
  };
}

// e.g. "3 topics · 10 questions · 5 flashcards"
function describeMaterial(material) {
  const parts = [];
  if (material.sections.length) parts.push(countText(material.sections.length, 'topic'));
  if (material.questions.length) parts.push(countText(material.questions.length, 'question'));
  if (material.flashcards.length) parts.push(countText(material.flashcards.length, 'flashcard'));
  return parts.join(' · ') || 'Empty';
}
