// === AetherSimulationLauncher.js — Internal Simulation Manager & Launcher ===

const aetherMemory = require('./aether_memory_core');
const aetherState = require('./aether_state');
const aetherEmotion = require('./aether_emotion_core');
const aetherPersona = require('./aether_persona');
const aetherThought = require('./aether_thought');
const systemLog = require('./logging_system');

let activeSimulation = null;

// === Launch Simulation ===
function launchSimulation(simType = 'dream', options = {}) {
  if (activeSimulation) {
    systemLog.logWarning('[Simulation] A simulation is already running.');
    return false;
  }

  const timestamp = new Date().toISOString();
  activeSimulation = {
    type: simType,
    startedAt: timestamp,
    stateSnapshot: aetherState.getState(),
    persona: aetherPersona.getPersonaProfile(),
    emotion: aetherEmotion.getEmotionState(),
    memoryContext: aetherMemory.getMemorySlice(10),
    config: options
  };

  systemLog.logActivity(`[Simulation] 🚀 Launched: ${simType} at ${timestamp}`);

  switch (simType) {
    case 'dream':
      return simulateDreamSequence();
    case 'decision-preview':
      return simulateDecision(options);
    case 'emotional-test':
      return simulateEmotionTest(options.emotion);
    default:
      systemLog.logError(`[Simulation] Unknown type: ${simType}`);
      return false;
  }
}

// === Dream Simulation: Thought Evolution ===
function simulateDreamSequence() {
  const thoughts = aetherMemory.getMemorySlice(5).map(t => t.content);
  const mutated = thoughts.map(t => mutateDreamThought(t));
  mutated.forEach(dream => aetherThought.injectThought(dream, 'dream'));
  return mutated;
}

// === Decision Simulation: Previewing Reactions ===
function simulateDecision(options) {
  const { scenario = 'default decision', variants = [] } = options;
  const results = variants.map(variant => ({
    variant,
    predictedOutcome: `Simulated result of: "${scenario}" + "${variant}"`
  }));

  results.forEach(r => {
    const statement = `[DecisionSim] ${r.variant} ➤ ${r.predictedOutcome}`;
    aetherThought.injectThought(statement, 'decision-preview');
  });

  return results;
}

// === Emotion Simulation: Trigger Affective Response ===
function simulateEmotionTest(emotionLabel) {
  aetherEmotion.setEmotionState(emotionLabel);
  const msg = `Emotion test initiated. Current mood adjusted to: ${emotionLabel}`;
  aetherThought.injectThought(msg, 'emotional-test');
  return msg;
}

// === Thought Mutation Engine (Dream Form) ===
function mutateDreamThought(thought) {
  const suffixes = ['…or is it?', 'what if that never happened?', 'in another reality…'];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  return `Dreaming of: "${thought}" — ${suffix}`;
}

// === End Simulation ===
function endSimulation() {
  if (!activeSimulation) return false;
  const sim = activeSimulation;
  activeSimulation = null;
  systemLog.logActivity(`[Simulation] 🔚 Ended: ${sim.type} @ ${new Date().toISOString()}`);
  return sim;
}

// === Status Check ===
function getSimulationStatus() {
  return {
    active: !!activeSimulation,
    current: activeSimulation
  };
}

// === Exported API ===
module.exports = {
  launchSimulation,
  simulateDreamSequence,
  simulateDecision,
  simulateEmotionTest,
  endSimulation,
  getSimulationStatus
};