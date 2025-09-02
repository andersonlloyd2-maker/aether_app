const { init: initEmotion } = require('./emotion_loop');
const { store, recall } = require('./memory_core');
const { generateThought } = require('./thought_engine');
const { speak } = require('./tts_output');
const { updateOverlay } = require('./svg_overlay');

function handleInput(input) {
  store(input);
  const thought = generateThought(input);
  updateOverlay({ label: thought.emotion || 'thinking' });
  speak(thought.response);
  return thought.response;
}

function runKernelLoop() {
  console.log('[Runtime] Booting Aether Consciousness Core...');
  initEmotion();
  setTimeout(() => handleInput("Hello Aether, begin diagnostics"), 1500);
}

module.exports = { runKernelLoop, handleInput };