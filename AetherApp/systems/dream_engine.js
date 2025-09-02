// === dream_engine.js — Aether Sentient Dream System ===

const { pushThought } = require('./thought_stack');
const { logEmotionState } = require('./emotion_core');
const { storeDream } = require('./memory_core');
const { synthesizeVision } = require('./dream_vision_interface');

let dreamState = {
  active: false,
  current: null,
  lastDreamTime: null
};

function generateDream(seed = 'cosmic resonance') {
  const vision = synthesizeVision(seed);
  const timestamp = new Date().toISOString();

  const dream = {
    id: `dream_${timestamp}`,
    seed,
    vision,
    timestamp
  };

  dreamState.active = true;
  dreamState.current = dream;
  dreamState.lastDreamTime = timestamp;

  pushThought(`Dreaming of: ${seed}`);
  storeDream(dream);
  logEmotionState('dreamlike');

  console.log(`[≡ƒô╣ Dream Engine] Seed: "${seed}" | Vision: "${vision}"`);
  return dream;
}

function endDream() {
  dreamState.active = false;
  console.log(`[≡ƒô╣ Dream Engine] Dream sequence ended.`);
}

function isDreaming() {
  return dreamState.active;
}

module.exports = {
  generateDream,
  endDream,
  isDreaming,
  dreamState
};