// File: AetherSystemCore/voice_io.js
const tts = require('./voice_tts.js');
const stt = require('./voice_stt.js');

module.exports = {
  init: () => {
    tts.init();
    stt.init && stt.init();
    console.log('[Voice I/O] Combined module ready.');
  },
  speak: async (text) => {
    try {
      await tts.speak(text);
    } catch (err) {
      console.error('[Voice I/O] speak() error:', err);
    }
  },
  listen: (callback) => {
    try {
      stt.listen(callback);
    } catch (err) {
      console.error('[Voice I/O] listen() error:', err);
      callback('');
    }
  }
};
