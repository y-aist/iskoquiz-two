/* Create page: import a JSON question bank.
   The file is checked first. Nothing is saved until "Add to question bank". */
(async () => {
  await ready;
  if (!currentUser()) return;

  const MAX_BANK_MB = 2;
  const MAX_ERRORS = 8; // how many to show at once
  let pending = null;   // { fileName, questions } waiting for the student to confirm

  function showMessage(text, type, errors = []) {
    $('bank-msg').className = 'form-msg ' + type; // 'error' or 'ok'
    $('bank-msg').textContent = text;
    const shown = errors.slice(0, MAX_ERRORS);
    if (errors.length > shown.length) shown.push(`...and ${errors.length - shown.length} more.`);
    $('bank-errors').innerHTML = shown.map(error => `<li>${esc(error)}</li>`).join('');
    $('bank-errors').hidden = !shown.length;
  }

  function clearPending() {
    pending = null;
    $('bank-preview').hidden = true;
  }

  async function checkFile(file) {
    clearPending();
    if (!file.name.toLowerCase().endsWith('.json')) return showMessage('Only .json files are accepted.', 'error');
    if (file.size > MAX_BANK_MB * 1024 * 1024) return showMessage(`That file is too big. The limit is ${MAX_BANK_MB} MB.`, 'error');

    const { questions, errors } = readBank(await file.text());
    if (errors.length) return showMessage(`${file.name} was not imported. Fix this, then try again:`, 'error', errors);

    // Skip what the bank already has
    const existing = (await loadQuestionBank()).questions;
    const fresh = mergeQuestions(existing, questions).slice(existing.length);
    const skipped = questions.length - fresh.length;
    if (!fresh.length) return showMessage('All the questions in that file are already in the question bank. Nothing was changed.', 'ok');

    pending = { fileName: file.name, questions: fresh };
    showMessage('', '');
    $('bank-summary').textContent = `${file.name}: ${countText(fresh.length, 'new question')}.`
      + (skipped ? ` Duplicates skipped: ${skipped}.` : '');
    $('bank-subjects').innerHTML = groupBySubject(fresh).map(group =>
      `<li>${esc(subjectLabel(group.subject))}: ${countText(group.questions.length, 'question')}, ${countText(topicNames(group.questions).length, 'topic')}</li>`).join('');
    $('bank-preview').hidden = false;
  }

  function renderBanks() {
    $('bank-list').innerHTML = account.banks.map(bank => `
      <div class="file-row">
        <div class="file-info"><div class="file-name">${esc(bank.fileName)}</div><div class="muted small">${countText(bank.questions.length, 'question')}</div></div>
        <button type="button" class="btn btn-plain btn-sm" data-remove="${bank.id}" aria-label="Remove ${esc(bank.fileName)}">Remove</button>
      </div>`).join('');
  }

  $('bank-btn').addEventListener('click', () => $('bank-input').click());
  $('bank-input').addEventListener('change', () => {
    const file = $('bank-input').files[0];
    if (file) {
      checkFile(file)
        .catch(() => showMessage('That file could not be read. Please try again.', 'error'))
        .finally(() => { $('bank-input').value = ''; }); // lets the student choose the same file again
    }
  });

  $('bank-save').addEventListener('click', async () => {
    if (!pending) return;
    const { fileName, questions } = pending;
    $('bank-save').disabled = true; // a double click must not save it twice
    try {
      await saveImportedBank(fileName, questions);
    } catch (error) {
      return showMessage(error.message, 'error');
    } finally {
      $('bank-save').disabled = false;
    }
    showMessage(`Added ${countText(questions.length, 'question')}. Open the Library to answer them.`, 'ok');
    clearPending();
    renderBanks();
  });
  $('bank-cancel').addEventListener('click', clearPending);

  $('bank-list').addEventListener('click', async e => {
    const id = Number(e.target.dataset.remove);
    if (!id || !confirm('Remove this question bank from your account? Your saved scores will stay.')) return;
    try { await deleteImportedBank(id); } catch (error) { return showMessage(error.message, 'error'); }
    clearPending();
    showMessage('Question bank removed.', 'ok');
    renderBanks();
  });

  renderBanks();
})();
