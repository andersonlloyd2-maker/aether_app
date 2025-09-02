document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.right = '0';
  overlay.style.background = '#222';
  overlay.style.color = '#0f0';
  overlay.style.padding = '10px';
  overlay.style.zIndex = '9999';
  overlay.innerText = '🟢 Aether Status: All Systems Go';
  document.body.appendChild(overlay);
});