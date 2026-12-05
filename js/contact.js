/* Help: Copy buttons for the email addresses */
document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    btn.textContent = 'Copied!';
  } catch (error) {
    btn.textContent = 'Not allowed';
  }
  setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
}));
