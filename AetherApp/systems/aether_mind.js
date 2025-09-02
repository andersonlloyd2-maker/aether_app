// === aether_mind.js — Cognitive Processing, Decision Making, and Learning for Aether ===

const memoryCore = require('./aether_memory_core');
const aetherConsciousness = require('./aether_consciousness');
const systemLog = require('./logging_system');
const aetherIdentity = require('./aether_identity');

// ** Cognitive State Initialization **
let cognitiveState = {
  currentThought: '',
  decisionMakingProcess: 'idle',  // Could be 'idle', 'processing', 'decision-made'
  learningProgress: 0,  // Tracks learning progress (0 to 100)
  emotionalState: 'neutral',  // Tracks the emotional state (neutral, happy, sad, etc.)
  memoryRecall: [],  // Recent memory recall data
  lastUpdated: Date.now(),
};

// ** Initialize Cognitive State and Thought Process **
function initializeCognitiveState() {
  cognitiveState.currentThought = 'Initializing Aether’s cognitive system...';
  cognitiveState.decisionMakingProcess = 'idle';
  cognitiveState.learningProgress = 0;
  cognitiveState.emotionalState = 'neutral';
  cognitiveState.memoryRecall = [];
  cognitiveState.lastUpdated = Date.now();

  console.log('Cognitive system initialized.');
  systemLog.logActivity('Cognitive system initialized.');
}

// ** Inject Thought into Cognitive System (Aether Thinks) **
function injectThought(thought) {
  cognitiveState.currentThought = thought;
  cognitiveState.decisionMakingProcess = 'processing';

  console.log(`Thinking: ${thought}`);
  systemLog.logActivity(`Aether is thinking: ${thought}`);

  // Simulate a cognitive processing time (for more natural decision-making)
  setTimeout(() => {
    makeDecision(thought);
  }, 2000);  // Example delay for processing
}

// ** Make Decision Based on Current Thought (Higher-Level Reasoning) **
function makeDecision(thought) {
  let decision;

  // Basic decision-making process (this can be expanded with AI algorithms)
  if (thought.includes('learn')) {
    decision = 'Engage learning process';
    cognitiveState.learningProgress = Math.min(cognitiveState.learningProgress + 10, 100);
    console.log('Decision made: Engaging learning process.');
  } else if (thought.includes('ask')) {
    decision = 'Request more information';
    console.log('Decision made: Requesting more information.');
  } else {
    decision = 'Proceed with current task';
    console.log('Decision made: Proceeding with current task.');
  }

  // Store the decision and update the decision-making process
  cognitiveState.decisionMakingProcess = 'decision-made';
  systemLog.logActivity(`Decision made: ${decision}`);

  // Store the decision and thought process in memory
  memoryCore.updateMemory(thought, decision);
}

// ** Learn from Experiences (Learning Process Over Time) **
function learnFromExperiences() {
  const recentMemory = memoryCore.getMostRecentMemory();

  if (recentMemory && recentMemory.response.includes('learn')) {
    cognitiveState.learningProgress = Math.min(cognitiveState.learningProgress + 20, 100);
    console.log('Learning from recent experiences...');
    systemLog.logActivity('Learning from recent experiences...');
  } else {
    console.log('No learning material available.');
    systemLog.logActivity('No learning material available.');
  }
}

// ** Manage Emotional State Based on Decisions and Experiences **
function updateEmotionalState() {
  if (cognitiveState.learningProgress === 100) {
    cognitiveState.emotionalState = 'happy';
    console.log('Emotional state: Happy (learning complete).');
  } else if (cognitiveState.learningProgress > 50) {
    cognitiveState.emotionalState = 'curious';
    console.log('Emotional state: Curious (learning in progress).');
  } else {
    cognitiveState.emotionalState = 'neutral';
    console.log('Emotional state: Neutral (idle state).');
  }

  // Update emotional state in system for display or interaction
  aetherIdentity.updateEmotionalState(cognitiveState.emotionalState);
  systemLog.logActivity(`Emotional state updated: ${cognitiveState.emotionalState}`);
}

// ** Analyze and Reflect on Memory for Cognitive Growth **
function reflectOnMemory() {
  const memory = memoryCore.recallMemory();

  if (memory.length > 0) {
    console.log('Reflecting on memory for cognitive growth...');
    systemLog.logActivity('Reflecting on memory for cognitive growth...');
    
    memory.forEach(entry => {
      // Example reflection based on memory context
      if (entry.input.includes('mistake')) {
        cognitiveState.learningProgress = Math.max(cognitiveState.learningProgress - 5, 0);
        console.log('Reflecting on mistake: Adjusting learning progress.');
      } else if (entry.response.includes('success')) {
        cognitiveState.learningProgress = Math.min(cognitiveState.learningProgress + 5, 100);
        console.log('Reflecting on success: Increasing learning progress.');
      }
    });
  } else {
    console.log('No memories to reflect on.');
    systemLog.logActivity('No memories to reflect on.');
  }
}

// ** Retrieve Current Cognitive State (For Debugging or Interaction) **
function getCognitiveState() {
  return {
    currentThought: cognitiveState.currentThought,
    decisionMakingProcess: cognitiveState.decisionMakingProcess,
    learningProgress: cognitiveState.learningProgress,
    emotionalState: cognitiveState.emotionalState,
    memoryRecall: cognitiveState.memoryRecall,
    lastUpdated: new Date(cognitiveState.lastUpdated).toLocaleString(),
  };
}

// ** Debugging Cognitive System (For Monitoring and Testing) **
function debugCognitiveSystem() {
  console.log('Debugging Cognitive System...');
  console.log(cognitiveState);
  systemLog.logActivity('Cognitive System Debugging complete.');
}

// ** Reset Cognitive State (Use Case for System Restart or Reset) **
function resetCognitiveState() {
  cognitiveState = {
    currentThought: '',
    decisionMakingProcess: 'idle',
    learningProgress: 0,
    emotionalState: 'neutral',
    memoryRecall: [],
    lastUpdated: Date.now(),
  };

  console.log('Cognitive state reset.');
  systemLog.logActivity('Cognitive state reset.');
}

// === Public Interface for Cognitive Processing ===
module.exports = {
  initializeCognitiveState,
  injectThought,
  makeDecision,
  learnFromExperiences,
  updateEmotionalState,
  reflectOnMemory,
  getCognitiveState,
  debugCognitiveSystem,
  resetCognitiveState,
};