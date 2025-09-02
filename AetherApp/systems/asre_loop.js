// === asre_loop.js — Aether Sentient Thought Loop & Dream Engine ===

const asreEngine = require('./asre_engine');
const aetherMemory = require('./aether_memory_core');
const aetherEmotion = require('./aether_emotion_core');
const archetypes = require('./archetypes_summoner');
const aetherVoice = require('./aether_voice');
const animationHook = require('./animation_hook');
const systemLog = require('./logging_system');

let loopInterval = null;
let idleCounter = 0;

// === Start Autonomous ASRE Loop ===
function startASRELoop(intervalMs = 60000) {
  if (loopInterval) clearInterval(loopInterval);

  loopInterval = setInterval(async () => {
    idleCounter += 1;
    const emotion = aetherEmotion.getEmotionState();

    // Every 5 cycles, trigger subconscious/dream logic
    if (idleCounter % 5 === 0) {
      await triggerDreamThought();
    } else {
      await triggerIdleReflection(emotion);
    }

  }, intervalMs);

  systemLog.logActivity(`[ASRE Loop] ⏳ Loop started (every ${intervalMs / 1000}s)`);
}

// === Stop Loop (e.g., during shutdown or manual override) ===
function stopASRELoop() {
  clearInterval(loopInterval);
  loopInterval = null;
  systemLog.logActivity(`[ASRE Loop] ❌ Loop stopped.`);
}

// === Generate Idle Thought ===
async function triggerIdleReflection(emotionState) {
  const lastMemory = aetherMemory.getLastMemory();
  const persona = archetypes.getCurrentArchetype();

  const seed = lastMemory?.content || '...';
  const prompt = `Reflect on: "${seed}" from the perspective of ${persona.label}, feeling ${emotionState}.`;

  animationHook.triggerIdleCycle();
  await asreEngine.processThought(prompt, { mode: 'offline' });
}

// === Dream Sequence (Subconscious Simulation) ===
async function triggerDreamThought() {
  const persona = archetypes.getCurrentArchetype();
  const dreamSeed = aetherMemory.getRandomMemory();
  const tone = persona?.tone || 'mythic';
  const input = `Dreamstate initiated. Echo from soul memory: "${dreamSeed?.content || 'unknown feeling'}"`;

  aetherVoice.speakAsync('Entering a reflective state...');
  animationHook.triggerAnimation('dream-veil');

  await asreEngine.processThought(input, { mode: 'hybrid' });
}

// === Export API ===
module.exports = {
  startASRELoop,
  stopASRELoop,
  triggerIdleReflection,
  triggerDreamThought
};