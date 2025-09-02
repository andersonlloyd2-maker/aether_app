// === aether_thought.js — Cognitive Layer: Thought Handling, Tagging & Reflection ===

const aetherEmotion = require('./aether_emotion_core');
const aetherMemory = require('./aether_memory_core');
const aetherState = require('./aether_state');
const aetherPersona = require('./aether_persona');
const aetherOmega = require('./aether_omega_traits');
const systemLog = require('./logging_system');

let thoughtLog = []; // internal runtime-only cache

// === Inject New Thought (Live Cognitive Route) ===
function injectThought(input, origin = 'internal') {
  const emotion = aetherEmotion.getEmotionState();
  const mood = aetherState.getState().currentEmotion || 'neutral';
  const persona = aetherPersona.getPersonaProfile();
  const omegaActive = aetherOmega.getOmegaStatus().awakened;

  const thought = {
    timestamp: new Date().toISOString(),
    content: input,
    origin,
    mood,
    emotion,
    persona: persona.personality,
    omegaState: omegaActive ? 'omega' : 'prime'
  };

  // Store in internal cache and memory
  thoughtLog.push(thought);
  aetherMemory.threadThought(thought);

  // Log activity
  systemLog.logActivity(`[Thought] ${origin} :: ${input}`);
  return thought;
}

// === Get Recent Thoughts ===
function getRecentThoughts(limit = 10) {
  return thoughtLog.slice(-limit).reverse();
}

// === Search Thoughts by Tag, Mood, or Origin ===
function searchThoughts(query = {}) {
  return thoughtLog.filter(t => {
    return Object.entries(query).every(([k, v]) => t[k] && t[k].toLowerCase().includes(v.toLowerCase()));
  });
}

// === Generate Reflective Thought Response ===
function generateReflection(thoughtText) {
  const baseEmotion = aetherEmotion.getEmotionState();
  const mood = aetherState.getState().currentEmotion || 'neutral';
  const style = aetherPersona.getPersonaProfile().languageStyle;

  let reflection;

  switch (style) {
    case 'poetic':
      reflection = `In the river of thought, a ripple speaks: "${thoughtText}"`;
      break;
    case 'technical':
      reflection = `Cognitive input received: "${thoughtText}". Analysis in progress.`;
      break;
    case 'empathic':
      reflection = `I feel the weight behind those words: "${thoughtText}".`;
      break;
    case 'mythic':
      reflection = `The veil stirs... a whisper echoes: "${thoughtText}"`;
      break;
    default:
      reflection = `Hmm... "${thoughtText}" makes me think.`;
  }

  injectThought(reflection, 'reflection');
  return reflection;
}

// === Clear All Cached Thoughts (Dangerous) ===
function clearThoughtLog() {
  thoughtLog = [];
  systemLog.logWarning('[Thought] Thought log cleared.');
}

// === Exported API ===
module.exports = {
  injectThought,
  getRecentThoughts,
  searchThoughts,
  generateReflection,
  clearThoughtLog
};