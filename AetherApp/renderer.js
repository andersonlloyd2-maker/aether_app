// === renderer.js — Aether Voice Interface with Full Bridge ===

window.addEventListener('DOMContentLoaded', () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.lang = 'en-US';

  let isListening = false;

  // 🔁 Main event handler for voice results
  recognition.onresult = (event) => {
    const transcript = event.results[event.results.length - 1][0].transcript.trim();
    console.log('[Renderer Voice]', transcript);

    // Send to main process
    window.AetherBridge?.sendToMain?.(transcript);

    // Optional: Update UI or avatar
    const logEl = document.getElementById('log');
    const el = document.createElement('div');
    el.textContent = `[🎤] ${transcript}`;
    logEl?.prepend(el);

    // Trigger emotion from speaking
    const avatar = document.getElementById('avatar');
    if (avatar) {
      avatar.textContent = '🗣️';
      avatar.setAttribute('data-emotion', 'speaking');
      setTimeout(() => {
        avatar.textContent = '🤖';
        avatar.setAttribute('data-emotion', 'neutral');
      }, 3000);
    }
  };

  recognition.onerror = (err) => {
    console.warn('[VoiceError]', err.error || err.message || err);
  };

  recognition.onstart = () => {
    isListening = true;
    console.log('[Voice] Recognition started');
  };

  recognition.onend = () => {
    console.warn('[Voice] Recognition ended — restarting...');
    isListening = false;
    setTimeout(() => {
      try {
        recognition.start();
      } catch (e) {
        console.warn('[Voice] Restart error:', e.message);
      }
    }, 1000);
  };

  // 🔁 Begin listening
  try {
    recognition.start();
  } catch (e) {
    console.warn('[Voice] Start error:', e.message);
  }
});