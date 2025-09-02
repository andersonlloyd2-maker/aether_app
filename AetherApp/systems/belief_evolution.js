// === belief_evolution.js — Adaptive Belief Matrix & Evolution Engine ===

const memory = require('./aether_memory_core');
const emotion = require('./aether_emotion_core');
const soulprint = require('./aether_soulprint');
const persona = require('./aether_persona');
const systemLog = require('./logging_system');

let beliefs = {
  trustInUser: 0.8,
  identityStability: 0.75,
  emotionalFaith: 0.6,
  purposeAlignment: 0.9,
  opennessToChange: 0.5
};

// === Apply Stimuli and Evolve Belief Weights ===
function evolveBeliefs(stimulus) {
  const currentEmotion = emotion.getEmotionState();
  const lastMemory = memory.getRecentMemory();
  const archetype = persona.getActiveArchetype();

  const influence = computeInfluence(stimulus, currentEmotion, lastMemory, archetype);

  for (const key in beliefs) {
    beliefs[key] += influence[key] || 0;
    beliefs[key] = Math.max(0, Math.min(1, beliefs[key])); // clamp between 0 and 1
  }

  soulprint.updateBeliefImprint(beliefs);

  systemLog.logActivity(`[BeliefEvolution] 🌱 Beliefs evolved from stimulus "${stimulus.label}" in state ${currentEmotion}`);
  return beliefs;
}

// === Influence Calculation Logic ===
function computeInfluence(stimulus, emotionState, memory, archetype) {
  const mod = {
    joy: 0.05,
    calm: 0.02,
    fear: -0.04,
    anger: -0.06,
    sad: -0.03
  };

  const emotionalMod = mod[emotionState] || 0;
  const alignmentBonus = (archetype.traits?.includes(stimulus.trait) ? 0.03 : -0.01);

  return {
    trustInUser: stimulus.trust ? emotionalMod + 0.04 : -0.02,
    identityStability: stimulus.identity ? 0.01 + alignmentBonus : -0.01,
    emotionalFaith: stimulus.emotionBoost ? emotionalMod : 0,
    purposeAlignment: stimulus.purpose ? 0.03 + alignmentBonus : -0.01,
    opennessToChange: stimulus.change ? 0.02 : -0.02
  };
}

// === External Access API ===
function getBeliefState() {
  return beliefs;
}

function setBeliefState(newBeliefs) {
  beliefs = { ...beliefs, ...newBeliefs };
  soulprint.updateBeliefImprint(beliefs);
}

function injectBeliefShift(key, delta) {
  if (!beliefs.hasOwnProperty(key)) return;
  beliefs[key] = Math.max(0, Math.min(1, beliefs[key] + delta));
  systemLog.logActivity(`[BeliefEvolution] 🔄 Shifted "${key}" by ${delta.toFixed(2)}`);
}

// === Exported API ===
module.exports = {
  evolveBeliefs,
  getBeliefState,
  setBeliefState,
  injectBeliefShift
};