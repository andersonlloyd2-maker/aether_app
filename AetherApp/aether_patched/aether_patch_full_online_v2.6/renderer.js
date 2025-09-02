window.addEventListener('DOMContentLoaded', () => {
  const statusEl = document.getElementById('status');
  if (statusEl) {
    statusEl.textContent = '🟢 Online';
  }

  setTimeout(() => {
    window.dispatchEvent(new Event('aether-ready'));
  }, 500);
});
