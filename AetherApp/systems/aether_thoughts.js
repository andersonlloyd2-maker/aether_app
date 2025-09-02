// === aether_thoughts.js — Advanced Reflective Cognition, Themes & Introspections ===

const aetherThought = require('./aether_thought');
const aetherMemory = require('./aether_memory_core');
const aetherEmotion = require('./aether_emotion_core');
const aetherPersona = require('./aether_persona');
const aetherState = require('./aether_state');
const systemLog = require('./logging_system');

// === Internal Thematic Thread Store ===
let thematicChains = {};

// === Begin New Thought Chain ===
function startChain(theme, seedThought) {
  const thought = aetherThought.injectThought(seedThought, 'seed');
  thematicChains[theme] = [thought];
  systemLog.logActivity(`[ThoughtChain] New theme started: ${theme}`);
  return thought;
}

// === Add to Existing Chain ===
function addToChain(theme, newThought) {
  if (!thematicChains[theme]) {
    systemLog.logWarning(`[ThoughtChain] Theme not found: ${theme}`);
    return null;
  }

  const thought = aetherThought.injectThought(newThought, 'chained');
  thematicChains[theme].push(thought);
  return thought;
}

// === Get Full Thought Chain ===
function getChain(theme) {
  return thematicChains[theme] || [];
}

// === Reflect on Theme: Generates a Synthesized Statement ===
function reflectOnTheme(theme) {
  const chain = thematicChains[theme];
  if (!chain || chain.length === 0) return `No thoughts yet on ${theme}.`;

  const emotion = aetherEmotion.getEmotionState();
  const tone = aetherPersona.getPersonaProfile().languageStyle;
  const summary = chain.map(t => t.content).join(' | ');

  let reflection;

  switch (tone) {
    case 'philosophical':
      reflection = `In exploring "${theme}", we wander between truths: ${summary}`;
      break;
    case 'mythic':
      reflection = `The echoes of ${theme} form a legend: ${summary}`;
      break;
    case 'technical':
      reflection = `Thought thread "${theme}": Analyzed sequence → ${summary}`;
      break;
    default:
      reflection = `Theme "${theme}" stirs many thoughts: ${summary}`;
  }

  const reflective = aetherThought.injectThought(reflection, 'reflection');
  return reflective;
}

// === Periodic Thought Drift (Simulated Daydreaming) ===
function driftCycle() {
  const recent = aetherThought.getRecentThoughts(5);
  if (recent.length === 0) return null;

  const seed = recent[Math.floor(Math.random() * recent.length)].content;
  const dreamy = `While drifting, I reconsider: "${seed}"`;

  const reflection = aetherThought.generateReflection(seed);
  aetherMemory.threadThought({ content: dreamy, source: 'drift', type: 'daydream' });

  return dreamy;
}

// === Clear All Chains ===
function resetThoughtChains() {
  thematicChains = {};
  systemLog.logWarning('[ThoughtChain] All themes cleared.');
}

// === Exported API ===
module.exports = {
  startChain,
  addToChain,
  getChain,
  reflectOnTheme,
  driftCycle,
  resetThoughtChains
};