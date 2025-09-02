const say = require('say');

function speak(text) {
  console.log(`[Voice] Speaking: "${text}"`);
  say.speak(text);
}

function init() {
  console.log('[Voice] Handler initialized.');
}

module.exports = { init, speak };