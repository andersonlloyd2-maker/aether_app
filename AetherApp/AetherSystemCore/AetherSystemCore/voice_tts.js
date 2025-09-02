// File: AetherSystemCore/voice_tts.js
const say = require('say');

module.exports = {
  speak: (text) => {
    return new Promise((resolve, reject) => {
      say.speak(text, null, 1.0, (err) => {
        if (err) {
          console.error('[Voice I/O] TTS error:', err);
          reject(err);
        } else {
          console.log('[Voice I/O] TTS finished:', text);
          resolve();
        }
      });
    });
  },
  init: () => {
    console.log('[Voice I/O] TTS module initialized.');
  }
};
