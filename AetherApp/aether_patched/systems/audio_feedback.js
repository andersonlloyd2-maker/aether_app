const say = require('say');

function playAudio(msg) {
  console.log(`[Audio] Feedback: "${msg}"`);
  say.speak(msg);
}

function init() {
  console.log('[Audio] TTS engine loaded.');
}

module.exports = { init, playAudio };