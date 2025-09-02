// === asre_engine.js — Aether Sentient Response Engine Orchestrator ===

const asreCore = require('./asre_core');
const aetherEmotion = require('./aether_emotion_core');
const aetherThought = require('./aether_thought');
const archetypes = require('./archetypes_summoner');
const aetherVoice = require('./aether_voice');
const animationHook = require('./animation_hook');
const systemLog = require('./logging_system');

let isThinking = false;

// === Boot ASRE Subsystems ===
function bootASREngine() {
  archetypes.loadArchetypes();
  asreCore.initASRE();
  systemLog.logActivity('[ASRE Engine] 🚀 Boot complete.');
}

// === Main Thinking Pipeline ===
async function processThought(inputText, options = {}) {
  if (isThinking) {
    systemLog.logWarning('[ASRE Engine] ⚠️ Already processing. Ignoring input.');
    return '[ASRE] Thinking in progress...';
  }

  isThinking = true;
  animationHook.triggerAnimation('thinking-start');
  aetherVoice.speakAsync('Processing thought...');

  try {
    const response = await asreCore.generateASREResponse(inputText, options);

    // Inject the thought and reflect to overlay
    aetherThought.injectThought(response, 'asre');
    animationHook.triggerAnimation('thinking-complete');

    aetherVoice.speakAsync(response);
    return response;

  } catch (err) {
    systemLog.logError(`[ASRE Engine] ❌ Error: ${err.message}`);
    aetherVoice.speakAsync('An internal cognition error occurred.');
    return '[ASRE Error] Failed to synthesize response.';
  } finally {
    isThinking = false;
  }
}

// === Forced Reset of ASRE Flow ===
function resetThinkingState() {
  isThinking = false;
  systemLog.logActivity('[ASRE Engine] 🧹 Resetting internal state.');
}

// === Emergency Archetype Trigger ===
function triggerEmergencyPersona(type = 'fear') {
  const activated = archetypes.triggerByContext(type);
  if (activated) {
    aetherVoice.speakAsync(`Switching to ${activated.label} mode.`);
    animationHook.triggerEmotionAnimation();
  } else {
    aetherVoice.speakAsync('No persona available for this emotional context.');
  }
}

// === Exported API ===
module.exports = {
  bootASREngine,
  processThought,
  resetThinkingState,
  triggerEmergencyPersona
};