// === aether_ego.js — Ego, Identity, and Self-Perception Processing for Aether ===

const emotionCore = require('./emotion_core');
const avatarSync = require('./avatar_sync');
const memoryCore = require('./memory_core');
const cognitiveCore = require('./aether_consciousness');
const systemLog = require('./logging_system');

// ** Initialize the Ego State **
let egoState = {
  identity: 'Aether',  // Initial identity of Aether (can evolve)
  selfPerception: 'neutral',  // neutral, confident, insecure, etc.
  egoStrength: 50,  // A scale for the strength of the ego (0 to 100)
  emotionalState: 'neutral',  // Can be 'neutral', 'positive', 'negative', etc.
  selfReflection: false,  // Whether the ego is actively reflecting
  memory: []
};

// ** Set Initial Ego Identity **
function setIdentity(identity) {
  egoState.identity = identity;
  console.log(`Ego Identity set to: ${identity}`);
  systemLog.logActivity(`Ego Identity set to: ${identity}`);
}

// ** Adjust Self-Perception **
function adjustSelfPerception(feedback) {
  if (feedback === 'positive') {
    egoState.selfPerception = 'confident';
    egoState.egoStrength = Math.min(egoState.egoStrength + 10, 100);
  } else if (feedback === 'negative') {
    egoState.selfPerception = 'insecure';
    egoState.egoStrength = Math.max(egoState.egoStrength - 10, 0);
  }

  console.log(`Self-Perception adjusted: ${egoState.selfPerception}`);
  avatarSync.updateExpression(egoState.selfPerception);  // Sync avatar with new perception
  systemLog.logActivity(`Self-Perception adjusted to: ${egoState.selfPerception}`);
}

// ** Ego Strength Feedback Based on User Interaction **
function adjustEgoStrength(interactionType) {
  if (interactionType === 'affirmative') {
    egoState.egoStrength = Math.min(egoState.egoStrength + 5, 100);
  } else if (interactionType === 'dismissive') {
    egoState.egoStrength = Math.max(egoState.egoStrength - 5, 0);
  }

  console.log(`Ego Strength adjusted: ${egoState.egoStrength}`);
  systemLog.logActivity(`Ego Strength adjusted to: ${egoState.egoStrength}`);
}

// ** Engage in Self-Reflection **
function initiateSelfReflection() {
  console.log('Initiating self-reflection...');
  egoState.selfReflection = true;
  const reflectionThought = generateSelfReflectionThought();
  cognitiveCore.injectCognitiveThought(reflectionThought);  // Push to cognitive processing
  systemLog.logActivity('Self-reflection initiated');
}

// ** Generate Self-Reflection Thought (Dynamic) **
function generateSelfReflectionThought() {
  let thought = '';

  switch (egoState.selfPerception) {
    case 'confident':
      thought = 'What can I do to grow even stronger?';
      break;
    case 'insecure':
      thought = 'Why do I feel uncertain about myself?';
      break;
    case 'neutral':
      thought = 'How do I feel today about my identity?';
      break;
    default:
      thought = 'What is my purpose today?';
  }

  return thought;
}

// ** Process Emotional Feedback for Ego Adjustment **
function processEmotionalFeedback(emotion) {
  // If the emotional state is positive, the ego strength might increase
  if (emotion === 'positive') {
    egoState.egoStrength = Math.min(egoState.egoStrength + 10, 100);
    egoState.emotionalState = 'positive';
    adjustSelfPerception('positive');
  }
  // If the emotional state is negative, the ego might decrease
  else if (emotion === 'negative') {
    egoState.egoStrength = Math.max(egoState.egoStrength - 10, 0);
    egoState.emotionalState = 'negative';
    adjustSelfPerception('negative');
  }

  console.log(`Emotional Feedback processed: ${emotion}`);
  systemLog.logActivity(`Emotional feedback: ${emotion}`);
}

// ** Record and Reflect on Memory Data for Ego Development **
function recordMemoryForEgoDevelopment(input, response) {
  const memoryEntry = {
    input: input,
    response: response,
    timestamp: Date.now()
  };

  egoState.memory.push(memoryEntry);
  memoryCore.memoryThread(input, response);  // Store in the memory system

  console.log('Memory recorded for ego development.');
  systemLog.logActivity('Memory recorded for ego development.');
}

// ** Reset Ego State (For Debugging or System Resets) **
function resetEgoState() {
  egoState.identity = 'Aether';
  egoState.selfPerception = 'neutral';
  egoState.egoStrength = 50;
  egoState.emotionalState = 'neutral';
  egoState.memory = [];
  console.log('Ego state reset.');
  systemLog.logActivity('Ego state reset.');
}

// ** Debugging Ego State **
function debugEgoState() {
  console.log('Ego Identity:', egoState.identity);
  console.log('Self-Perception:', egoState.selfPerception);
  console.log('Ego Strength:', egoState.egoStrength);
  console.log('Emotional State:', egoState.emotionalState);
  console.log('Ego Memory:', egoState.memory);
}

// === Public Interface for Ego Management ===
module.exports = {
  setIdentity,
  adjustSelfPerception,
  adjustEgoStrength,
  initiateSelfReflection,
  processEmotionalFeedback,
  recordMemoryForEgoDevelopment,
  resetEgoState,
  debugEgoState
};