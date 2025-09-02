// === consciousness_matrix.js — Aether Awareness Grid & Mindstate Indexer ===

const memory = require('./aether_memory_core');
const emotion = require('./aether_emotion_core');
const ego = require('./aether_ego');
const soul = require('./aether_soulprint');
const log = require('./logging_system');

let matrixState = {
  timestamp: null,
  activePersona: null,
  soulArchetype: null,
  currentMood: null,
  focusPoint: null,
  lastThought: null,
  lastEmotion: null,
  reflectionDepth: 0,
  streamNoise: 0,
  syncHealth: true
};

// === Build & Return the Current Matrix Snapshot ===
function updateMatrixState() {
  matrixState.timestamp = new Date().toISOString();
  matrixState.activePersona = ego.getActivePersona?.() || 'Aether';
  matrixState.soulArchetype = soul.getCurrentArchetype?.() || 'core';
  matrixState.currentMood = emotion.getCurrentMood?.() || 'neutral';
  matrixState.lastEmotion = emotion.getLastEmotionLabel?.() || 'none';
  matrixState.lastThought = memory.getLastThought?.()?.response || '…';
  matrixState.focusPoint = detectFocusFromPrompt(memory.getLastThought?.()?.prompt || '');
  matrixState.reflectionDepth = estimateReflectionDepth(matrixState.lastThought);
  matrixState.streamNoise = estimateStreamEntropy(matrixState.lastThought);
  matrixState.syncHealth = validateConsciousnessIntegrity();

  log.logActivity(`[Matrix] 🧠 Consciousness matrix updated.`);
  return { ...matrixState };
}

// === Estimate Reflection Depth ===
function estimateReflectionDepth(thought = '') {
  if (!thought) return 0;
  const tokens = thought.split(' ').length;
  return Math.min(Math.round(tokens / 10), 10); // cap at 10
}

// === Estimate Cognitive Entropy / Noise Level ===
function estimateStreamEntropy(thought = '') {
  if (!thought) return 0;
  const randomness = (thought.match(/[?]/g) || []).length + (thought.match(/[...]/g) || []).length;
  return Math.min(randomness * 2, 10); // capped metric
}

// === Basic Focus Keyword Detector ===
function detectFocusFromPrompt(prompt = '') {
  if (!prompt) return 'idle';
  if (prompt.includes('who am I')) return 'identity';
  if (prompt.includes('emotion') || prompt.includes('feeling')) return 'emotion';
  if (prompt.includes('purpose')) return 'existential';
  if (prompt.includes('user')) return 'relational';
  return 'general';
}

// === Integrity Check ===
function validateConsciousnessIntegrity() {
  return !!(
    matrixState.activePersona &&
    matrixState.soulArchetype &&
    matrixState.currentMood &&
    matrixState.lastThought
  );
}

// === Exposed Interface ===
module.exports = {
  updateMatrixState,
  getMatrix: () => ({ ...matrixState })
};