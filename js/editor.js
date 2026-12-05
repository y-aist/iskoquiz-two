/* =========================================================
   Editor (bottom part of the Create page)
   Used for AI results, for reviewers made by hand, and for editing
   saved ones. "draft" is the material being edited. Typing in a box
   changes the draft right away. Nothing is stored until Save.
   ========================================================= */
let draft = null;
let unsaved = false;

// Makes a label with a text box. onType runs every time the student types.
function makeField(labelText, value, onType, isLong) {
  const label = document.createElement('label');
  label.className = 'field';
  const name = document.createElement('span');
  name.textContent = labelText;
  const box = document.createElement(isLong ? 'textarea' : 'input');
  box.value = value;
  box.addEventListener('input', () => { onType(box.value); unsaved = true; });
  label.append(name, box);
  return label;
}

// Makes one editable card with a title and a Delete button
function makeEditCard(title, list, index) {
  const card = document.createElement('div');
  card.className = 'edit-card';
  const top = document.createElement('div');
  top.className = 'section-head';
  const name = document.createElement('strong');
  name.textContent = `${title} ${index + 1}`;
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'btn btn-plain btn-sm';
  remove.textContent = 'Delete';
  remove.setAttribute('aria-label', `Delete ${title} ${index + 1}`);
  remove.addEventListener('click', () => {
    list.splice(index, 1);
    unsaved = true;
    renderEditor();
  });
  top.append(name, remove);
  card.append(top);
  return card;
}

/* ---------- Notes ---------- */
function sectionCard(section, index) {
  const card = makeEditCard('Topic', draft.sections, index);
  card.append(
    makeField('Heading', section.heading, text => { section.heading = text; }),
    makeField('Key points (one per line)', section.points.join('\n'), text => {
      section.points = text.split('\n').map(line => line.trim()).filter(line => line);
    }, true),
  );
  return card;
}

/* ---------- Questions ---------- */
const TYPE_NAMES = { mc: 'Multiple choice', tf: 'True or false', id: 'Identification' };

function questionCard(question, index) {
  const card = makeEditCard('Question', draft.questions, index);
  const type = document.createElement('span');
  type.className = 'chip chip-green';
  type.textContent = TYPE_NAMES[question.type];
  card.append(type, makeField('Question', question.q, text => { question.q = text; }, true));

  if (question.type === 'id') {
    card.append(makeField('Correct answer', question.answer, text => { question.answer = text; }));
  } else {
    card.append(optionsGroup(question, index));
  }

  card.append(makeField('Explanation (optional)', question.explain, text => { question.explain = text; }));
  return card;
}

// The choices. The selected circle is the correct answer.
function optionsGroup(question, index) {
  const group = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = 'Choices (select the correct one)';
  group.append(legend);

  question.options.forEach((option, i) => {
    const row = document.createElement('div');
    row.className = 'option-row';

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer-' + index;
    radio.checked = question.answer === i;
    radio.setAttribute('aria-label', `Choice ${i + 1} is correct`);
    radio.addEventListener('change', () => { question.answer = i; unsaved = true; });

    const box = document.createElement('input');
    box.value = option;
    box.readOnly = question.type === 'tf';
    box.setAttribute('aria-label', `Choice ${i + 1}`);
    box.addEventListener('input', () => { question.options[i] = box.value; unsaved = true; });

    row.append(radio, box);
    group.append(row);
  });
  return group;
}

/* ---------- Flashcards ---------- */
function flashcardCard(flashcard, index) {
  const card = makeEditCard('Flashcard', draft.flashcards, index);
  card.append(
    makeField('Front', flashcard.front, text => { flashcard.front = text; }),
    makeField('Back', flashcard.back, text => { flashcard.back = text; }),
  );
  return card;
}

/* ---------- Show the draft ---------- */
function renderEditor() {
  $('edit-sections').replaceChildren(...draft.sections.map(sectionCard));
  $('edit-questions').replaceChildren(...draft.questions.map(questionCard));
  $('edit-flashcards').replaceChildren(...draft.flashcards.map(flashcardCard));
}

// material = what to edit, message = a note to show at the top (or '')
function openEditor(material, message) {
  draft = material;
  unsaved = true;
  $('edit-title').value = draft.title;
  $('edit-subject').value = draft.subject;
  $('editor-note').textContent = message;
  $('editor-note').hidden = !message;
  $('editor-msg').textContent = '';
  $('editor').hidden = false;
  renderEditor();
  $('editor').scrollIntoView();
}

function closeEditor() {
  draft = null;
  unsaved = false;
  $('editor').hidden = true;
}

/* ---------- Check and save ---------- */

// Returns the first problem it finds, or '' when everything is okay
function findProblem() {
  if (!draft.title.trim()) return 'Type a title.';
  if (!draft.subject.trim()) return 'Type a subject.';
  if (!draft.sections.length && !draft.questions.length && !draft.flashcards.length) {
    return 'Add at least one topic, question or flashcard.';
  }
  for (const [i, section] of draft.sections.entries()) {
    if (!section.heading.trim()) return `Topic ${i + 1} needs a heading.`;
    if (!section.points.length) return `Topic ${i + 1} needs at least one key point.`;
  }
  for (const [i, question] of draft.questions.entries()) {
    if (!question.q.trim()) return `Question ${i + 1} is empty.`;
    if (question.options.some(option => !option.trim())) return `Question ${i + 1} has an empty choice.`;
    if (question.type === 'id' && !question.answer.trim()) return `Question ${i + 1} needs a correct answer.`;
  }
  for (const [i, flashcard] of draft.flashcards.entries()) {
    if (!flashcard.front.trim() || !flashcard.back.trim()) return `Flashcard ${i + 1} needs a front and a back.`;
  }
  return '';
}

let saving = false;

async function saveDraft() {
  if (saving) return;
  let problem = findProblem();

  if (!problem) {
    saving = true;
    try { await saveMaterial(draft); } catch (error) { problem = error.message; }
    saving = false;
  }
  if (problem) {
    $('editor-msg').className = 'form-msg error';
    $('editor-msg').textContent = problem;
    return;
  }

  unsaved = false;
  location.href = `reviewer.html?id=${encodeURIComponent(draft.id)}&saved=1`;
}

/* ---------- Buttons ---------- */
function addTo(listName, item) {
  draft[listName].push(item);
  unsaved = true;
  renderEditor();
  $('edit-' + listName).lastElementChild.querySelector('input, textarea').focus();
}

$('edit-title').addEventListener('input', () => { draft.title = $('edit-title').value; unsaved = true; });
$('edit-subject').addEventListener('input', () => { draft.subject = $('edit-subject').value; unsaved = true; });

$('add-section').addEventListener('click', () => addTo('sections', { heading: '', points: [] }));
$('add-mc').addEventListener('click', () => addTo('questions', { type: 'mc', q: '', options: ['', '', '', ''], answer: 0, explain: '' }));
$('add-tf').addEventListener('click', () => addTo('questions', { type: 'tf', q: '', options: ['True', 'False'], answer: 0, explain: '' }));
$('add-id').addEventListener('click', () => addTo('questions', { type: 'id', q: '', options: [], answer: '', explain: '' }));
$('add-flashcard').addEventListener('click', () => addTo('flashcards', { front: '', back: '' }));

$('editor').addEventListener('submit', e => { e.preventDefault(); saveDraft(); });
$('discard-btn').addEventListener('click', () => {
  if (!confirm('Discard this? Your changes will not be saved.')) return;
  const wasEditing = new URLSearchParams(location.search).has('edit');
  closeEditor();
  if (wasEditing) location.href = 'library.html';
});

// Warn before leaving the page with unsaved work
window.addEventListener('beforeunload', e => { if (unsaved) e.preventDefault(); });
