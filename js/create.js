/* Create: make a reviewer by hand, or edit a saved one.
   The editor itself is in editor.js. Importing a JSON question bank is in importbank.js. */
(() => {
  const user = requireLogin();
  if (!user) return;

  // Subject suggestions: GE courses + subjects this account already has scores in
  const subjects = new Set([...GE_COURSES.map(c => `${c.code} – ${c.title}`), ...Object.keys(user.bests)]);
  $('subject-list').innerHTML = [...subjects].map(s => `<option value="${esc(s)}">`).join('');

  $('manual-btn').addEventListener('click', () => {
    if (draft && !confirm('This will replace the unsaved work in the editor. Continue?')) return;
    openEditor(blankMaterial('user'), '');
    $('edit-title').focus();
  });

  const editId = new URLSearchParams(location.search).get('edit');
  if (editId) {
    const saved = findMaterial(editId);
    if (saved) {
      $('create-layout').hidden = true;
      $('page-title').textContent = 'Edit reviewer';
      $('page-text').textContent = 'Change anything you want, then save.';
      openEditor(saved, '');
      unsaved = false;
      window.scrollTo(0, 0);
    } else {
      $('page-text').textContent = 'That reviewer was not found in your Library.';
    }
  }
})();
