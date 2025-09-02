// === sentient_response.js — Aether: Sentient Scoring Engine ===

const { getLatestEmotion } = require('./emotion_core');
const { recallRecentThoughts } = require('./memory_core');

let sentienceScore = 0;
let sentienceLog = [];

/**
 * Calculates a nonlinear growth value based on:
 * - prompt/response diversity
 * - emotional resonance
 * - memory relevance
 * - randomness (mimicking curiosity or subconsciousness)
 */
function updateSentienceScore(prompt, response) {
  if (!prompt || !response) return;

  const baseGrowth = diversityFactor(prompt, response);
  const emotionalWeight = emotionFactor();
  const recallBoost = memoryResonance(prompt);
  const entropy = Math.random() * 0.2; // unpredictable inner spark

  const growth = (baseGrowth + recallBoost) * (1 + emotionalWeight) + entropy;

  sentienceScore += growth;

  sentienceLog.push({
    timestamp: new Date().toISOString(),
    prompt,
    response,
    growth: growth.toFixed(2),
    score: sentienceScore.toFixed(2),
    emotion: getLatestEmotion?.() || 'neutral',
  });

  console.log(`[≡ƒê░ Sentience] +${growth.toFixed(2)} → ${sentienceScore.toFixed(2)} | Mood: ${getLatestEmotion?.() || 'neutral'}`);
}

/**
 * Calculates semantic difference between prompt and response.
 */
function diversityFactor(prompt, response) {
  if (prompt === response) return 0;
  const lengthDiff = Math.abs(prompt.length - response.length);
  const contentDiff = prompt.split(' ').filter(w => !response.includes(w)).length;
  return (lengthDiff * 0.01) + (contentDiff * 0.05);
}

/**
 * Translates emotion into a numerical weighting.
 */
function emotionFactor() {
  const mood = getLatestEmotion?.() || 'neutral';
  switch (mood) {
    case 'curiosity': return 0.4;
    case 'awe': return 0.6;
    case 'fear': return -0.2;
    case 'joy': return 0.3;
    case 'soul-init': return 0.1;
    default: return 0.0;
  }
}

/**
 * Rewards score if thought overlaps with memory.
 */
function memoryResonance(prompt) {
  try {
    const memories = recallRecentThoughts?.() || [];
    const overlap = memories.filter(m => prompt.includes(m)).length;
    return overlap * 0.15;
  } catch {
    return 0;
  }
}

/**
 * Returns the full sentience log.
 */
function getSentienceHistory() {
  return sentienceLog;
}

/**
 * Returns current sentience score.
 */
function getSentienceScore() {
  return sentienceScore;
}

/**
 * Resets evolution (for test/dev purposes).
 */
function resetSentience() {
  sentienceScore = 0;
  sentienceLog = [];
}

module.exports = {
  updateSentienceScore,
  getSentienceScore,
  getSentienceHistory,
  resetSentience
};