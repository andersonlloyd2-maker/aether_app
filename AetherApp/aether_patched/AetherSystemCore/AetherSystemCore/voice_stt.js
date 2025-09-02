// File: AetherSystemCore/voice_stt.js
module.exports = {
  listen: async (callback) => {
    console.log('[Voice I/O] STT stub simulating transcription...');
    setTimeout(() => {
      const transcript = 'This is a stub transcript.';
      console.log('[Voice I/O] STT stub transcript:', transcript);
      callback(transcript);
    }, 2000);
  },
  init: () => console.log('[Voice I/O] STT stub initialized')
};
