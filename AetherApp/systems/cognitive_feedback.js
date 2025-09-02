// === cognitive_feedback.js — Aether Mind State Relay System (v1.3) ===

const log = require('./logging_system');

let internalState = {
  focus: 'stable',              // 'stable', 'fragmented', 'obsessed'
  clarity: 'high',              // 'high', 'medium', 'low'
  emotionalSignal: 'neutral',   // propagated from emotion_core
  noiseLevel: 0.02,             // floating-point representation of processing interference
  lastUpdate: new Date().toISOString(),
  feedbackHistory: []
};

// === Submit Feedback Pulse ===
// Accepts a structured cognitive signal for integration
function submitCognitiveFeedback(feedback = {}) {
  const {
    focus = internalState.focus,
    clarity = internalState.clarity,
    emotionalSignal = internalState.emotionalSignal,
    noiseLevel = internalState.noiseLevel
  } = feedback;

  internalState = {
    focus,
    clarity,
    emotionalSignal,
    noiseLevel,
    lastUpdate: new Date().toISOString(),
    feedbackHistory: [...internalState.feedbackHistory.slice(-99), feedback]
  };

  log.logActivity(`[CognitiveFeedback] Signal integrated — Focus: ${focus}, Clarity: ${clarity}, Emotion: ${emotionalSignal}, Noise: ${noiseLevel}`);
}

// === Retrieve Current Cognitive State ===
function getCognitiveState() {
  return {
    focus: internalState.focus,
    clarity: internalState.clarity,
    emotionalSignal: internalState.emotionalSignal,
    noiseLevel: internalState.noiseLevel,
    lastUpdate: internalState.lastUpdate
  };
}

// === Retrieve Cognitive History Log ===
function getFeedbackHistory(limit = 10) {
  return internalState.feedbackHistory.slice(-limit);
}

// === Reset Feedback Buffer ===
function resetCognitiveBuffer() {
  internalState.feedbackHistory = [];
  log.logActivity('[CognitiveFeedback] Feedback history reset.');
}

// === Exported Interface ===
module.exports = {
  submitCognitiveFeedback,
  getCognitiveState,
  getFeedbackHistory,
  resetCognitiveBuffer
};