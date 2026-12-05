/* Create: import a PDF or paste notes, let the AI make study materials,
   or make a reviewer by hand. The editor itself is in editor.js. */
(async () => {
  await ready;
  const user = requireLogin();
  if (!user) return;

  const MAX_FILE_MB = 10;
  const MAX_NOTES = 100000;

  const fileInput = $('file-input');
  const notes = $('notes');
  let items = 20;
  let currentFile = null;
  let busy = false;

  // Subject suggestions: GE courses + subjects this account already has scores in
  const subjects = new Set([...GE_COURSES.map(c => `${c.code} – ${c.title}`), ...Object.keys(user.bests)]);
  $('subject-list').innerHTML = [...subjects].map(s => `<option value="${esc(s)}">`).join('');

  function showMessage(text, type) {
    $('create-msg').className = 'form-msg ' + type; // 'error' or 'ok'
    $('create-msg').textContent = text;
  }

  /* ---------- Step 1: PDF to text ---------- */
  async function importPdf(file) {
    if (!file.name.toLowerCase().endsWith('.pdf')) return showMessage('Only PDF files are accepted.', 'error');
    if (file.size > MAX_FILE_MB * 1024 * 1024) return showMessage(`That PDF is too big. The limit is ${MAX_FILE_MB} MB.`, 'error');

    currentFile = file;
    showMessage('', '');
    $('file-name').textContent = file.name;
    $('file-status').textContent = 'Reading your PDF...';
    $('file-row').hidden = false;

    const form = new FormData();
    form.append('pdf', file);
    try {
      const result = await api('POST', '/extract', form);
      if (currentFile !== file) return; // removed or replaced while loading
      notes.value = result.text;
      showNotes();
      $('file-status').textContent = `Done. ${countText(result.pages, 'page')} read.`;
      showMessage('PDF imported. Check the text below, then generate.', 'ok');
    } catch (error) {
      if (currentFile !== file) return;
      removeFile();
      showMessage(error.message, 'error');
    }
  }

  function removeFile() {
    currentFile = null;
    fileInput.value = '';
    $('file-row').hidden = true;
  }

  function showNotes() {
    $('notes-field').hidden = false;
    updateNotesCount();
  }

  function updateNotesCount() {
    $('notes-count').textContent = `${notes.value.length.toLocaleString()} of ${MAX_NOTES.toLocaleString()} characters`;
  }

  $('choose-btn').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    fileInput.value = ''; // lets the student choose the same file again
    if (file) importPdf(file);
  });
  $('remove-file').addEventListener('click', () => {
    removeFile();
    notes.value = '';
    updateNotesCount();
    showMessage('', '');
  });
  $('paste-btn').addEventListener('click', () => { showNotes(); notes.focus(); });
  notes.addEventListener('input', updateNotesCount);

  // Drag and drop
  const dropzone = $('dropzone');
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evt => dropzone.addEventListener(evt, e => {
    e.preventDefault();
    dropzone.classList.toggle('dragging', evt === 'dragenter' || evt === 'dragover');
  }));
  dropzone.addEventListener('drop', e => {
    const file = e.dataTransfer.files[0];
    if (file) importPdf(file);
  });

  // Number of items
  document.querySelectorAll('#item-pills .pill').forEach(pill => pill.addEventListener('click', () => {
    document.querySelectorAll('#item-pills .pill').forEach(p => {
      p.classList.toggle('active', p === pill);
      p.setAttribute('aria-pressed', p === pill);
    });
    items = Number(pill.textContent);
  }));

  /* ---------- Step 2: text to study material ---------- */
  function setLoading(isLoading) {
    busy = isLoading;
    $('generate-btn').disabled = isLoading;
    $('generate-btn').textContent = isLoading ? 'Generating...' : 'Generate';
    $('preview').classList.toggle('loading', isLoading);
    if (isLoading) $('preview-text').textContent = 'The AI is reading your notes. This can take a minute or two.';
  }

  $('create-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;

    const subject = $('subject').value.trim();
    const types = [...document.querySelectorAll('[name="type"]:checked')].map(c => c.value);
    const text = notes.value.trim();
    const error = !text ? 'Choose a PDF or paste your notes first.'
      : text.length < 50 ? 'Your notes are too short. Add at least 50 characters.'
      : text.length > MAX_NOTES ? 'Your notes are too long. Remove some parts first.'
      : !subject ? 'Type the subject of your notes.'
      : !types.length ? 'Choose at least one thing to generate.' : '';

    notes.setAttribute('aria-invalid', Boolean(error) && (text.length < 50 || text.length > MAX_NOTES));
    $('subject').setAttribute('aria-invalid', !subject);
    if (error) return showMessage(error, 'error');
    if (draft && !confirm('Generating again will replace the unsaved work in the editor. Continue?')) return;

    showMessage('', '');
    setLoading(true);
    try {
      const result = await api('POST', '/generate', { notes: text, subject, items, types });
      showResult(result, subject);
    } catch (problem) {
      showMessage(problem.message, 'error');
      $('preview-text').textContent = 'Nothing was generated yet.';
    }
    setLoading(false);
  });

  function showResult(result, subject) {
    const material = blankMaterial('ai');
    material.title = result.title;
    material.subject = subject;
    material.sections = result.sections;
    material.questions = result.questions;
    material.flashcards = result.flashcards;

    const isEmpty = !material.sections.length && !material.questions.length && !material.flashcards.length;
    const warning = result.enoughContent ? '' : result.message || 'Your notes may not have enough information.';
    if (isEmpty) {
      $('preview-text').textContent = 'Nothing was generated.';
      return showMessage(warning || 'The AI could not make anything from these notes.', 'error');
    }

    $('preview-text').textContent = `Ready: ${describeMaterial(material)}. Check it in the editor below, then save.`;
    showMessage('Done! Check your study material below, then save it.', 'ok');
    openEditor(material, warning);
  }

  /* ---------- Make by hand, or edit a saved one ---------- */
  $('manual-btn').addEventListener('click', () => {
    if (draft && !confirm('This will replace the unsaved work in the editor. Continue?')) return;
    openEditor(blankMaterial('user'), '');
    $('edit-title').focus();
  });

  const editId = new URLSearchParams(location.search).get('edit');
  if (editId) {
    const saved = myMaterials().find(material => material.id === editId);
    if (saved) {
      $('create-layout').hidden = true;
      $('page-title').textContent = 'Edit reviewer';
      $('page-text').textContent = 'Change anything you want, then save.';
      openEditor(saved, '');
      unsaved = false;
      window.scrollTo(0, 0);
    } else {
      showMessage('That reviewer was not found in your Library.', 'error');
    }
  }
})();
