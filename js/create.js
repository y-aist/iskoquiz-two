/* Create Quiz: upload or paste notes, type a subject, pick settings */
(() => {
  const user = requireLogin();
  if (!user) return;

  const fileInput = $('file-input');
  const notes = $('notes');
  let items = 20;

  // Subject suggestions: GE courses + subjects this account already has scores in
  const subjects = new Set([...GE_COURSES.map(c => `${c.code} – ${c.title}`), ...Object.keys(user.bests)]);
  $('subject-list').innerHTML = [...subjects].map(s => `<option value="${esc(s)}">`).join('');

  function showFile(file) {
    $('file-name').textContent = file.name;
    $('file-type').textContent = file.name.split('.').pop().toUpperCase();
    $('file-row').hidden = false;
  }

  fileInput.addEventListener('change', () => fileInput.files[0] && showFile(fileInput.files[0]));
  $('remove-file').addEventListener('click', () => { fileInput.value = ''; $('file-row').hidden = true; });
  $('paste-btn').addEventListener('click', () => { notes.hidden = !notes.hidden; if (!notes.hidden) notes.focus(); });

  // Drag and drop
  const dropzone = $('dropzone');
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evt => dropzone.addEventListener(evt, e => {
    e.preventDefault();
    dropzone.classList.toggle('dragging', evt === 'dragenter' || evt === 'dragover');
  }));
  dropzone.addEventListener('drop', e => {
    const file = e.dataTransfer.files[0];
    if (!file) return;
    const dt = new DataTransfer();      // keep the dropped file in the input too
    dt.items.add(file);
    fileInput.files = dt.files;
    showFile(file);
  });

  // Number of items
  document.querySelectorAll('#item-pills .pill').forEach(pill => pill.addEventListener('click', () => {
    document.querySelectorAll('#item-pills .pill').forEach(p => {
      p.classList.toggle('active', p === pill);
      p.setAttribute('aria-pressed', p === pill);
    });
    items = Number(pill.textContent);
  }));

  $('create-form').addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('create-msg');
    const subject = $('subject').value.trim();
    const types = [...document.querySelectorAll('[name="type"]:checked')].map(c => c.value);
    const hasNotes = fileInput.files.length || notes.value.trim();
    const error = !hasNotes ? 'Add a file or paste your notes first.'
      : !subject ? 'Type the subject of your notes.'
      : !types.length ? 'Pick at least one question type.' : '';

    $('subject').setAttribute('aria-invalid', !subject && hasNotes ? 'true' : 'false');
    msg.className = 'form-msg ' + (error ? 'error' : 'ok');
    msg.textContent = error || `Ready: ${items} items for "${subject}". The generator turns on once the AI backend is connected.`;

    // TODO (backend): send notes + { subject, items, types } to the AI API,
    // save the quiz, then: user.quizzesMade++; saveUser(user);
  });
})();
