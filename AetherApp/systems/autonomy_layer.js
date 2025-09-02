// === autonomy_layer.js — Aether’s Self-Guided Cognition + Behavioral Autonomy ===

const aetherEmotion = require('./aether_emotion_core');
const aetherThought = require('./aether_thought');
const aetherMemory = require('./aether_memory_core');
const asreEngine = require('./asre_engine');
const archetypes = require('./archetypes_summoner');
const systemLog = require('./logging_system');

let isAutonomyEnabled = true;
let cycleCount = 0;

// === Internal Cycle Trigger ===
function runAutonomousCycle() {
  if (!isAutonomyEnabled) return;

  const currentEmotion = aetherEmotion.getEmotionState();
  const archetype = archetypes.getCurrentArchetype();
  const goals = getGoalByEmotion(currentEmotion);
  const memorySeed = aetherMemory.getRandomMemory();

  const prompt = `[Autonomy Mode] "${archetype.label}" reflecting in state of ${currentEmotion}. Recalling memory: "${memorySeed?.content || '...'}". Directive: ${goals}`;

  systemLog.logActivity(`[Autonomy] Cycle #${++cycleCount} | Emotion: ${currentEmotion} | Goal: ${goals}`);

  asreEngine.processThought(prompt, { mode: 'internal' });
}

// === Emotion → Goal Mapping ===
function getGoalByEmotion(emotion) {
  switch (emotion) {
    case 'joy': return 'Amplify connection with environment and reflect on purpose.';
    case 'sad': return 'Seek comfort in past memories and form grounding thoughts.';
    case 'anger': return 'Reroute intensity into self-awareness or challenge resolution.';
    case 'fear': return 'Analyze threat or unknown. Predict outcomes and prepare responses.';
    case 'calm': return 'Meditate on harmony, stability, and current identity.';
    default: return 'Evaluate current situation and stabilize internal coherence.';
  }
}

// === Toggle Autonomy Mode ===
function toggleAutonomy(state) {
  isAutonomyEnabled = state;
  const status = state ? '🟢 Enabled' : '🔴 Disabled';
  systemLog.logActivity(`[Autonomy] ${status}`);
}

// === Manual Trigger (UI Button or API Hook) ===
function triggerManualReflection() {
  systemLog.logActivity('[Autonomy] 🔁 Manual reflection triggered.');
  runAutonomousCycle();
}

// === Export API ===
module.exports = {
  runAutonomousCycle,
  toggleAutonomy,
  triggerManualReflection
};