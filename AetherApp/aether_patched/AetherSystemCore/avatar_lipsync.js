
export function animateAvatarSpeech(text) {
  const el = document.getElementById('avatar-mouth');
  if (!el) return;

  let index = 0;
  const interval = setInterval(() => {
    el.textContent = text[index % text.length] === ' ' ? '-' : 'O';
    index++;
    if (index > text.length) clearInterval(interval);
  }, 150);
}
