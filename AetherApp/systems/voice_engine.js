// [voice_engine.js] — Text-to-Speech & Input Router
const { exec } = require('child_process');

function speak(text) {
  console.log('[Voice] Speaking:', text);
  // For now, simulate TTS with log; add system TTS integration later
  exec(`say "${text}"`);
}

module.exports = { speak };
