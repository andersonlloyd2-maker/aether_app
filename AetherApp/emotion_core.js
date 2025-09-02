// emotion_core.js — Aether Emotion Handler

console.log('[Debug] emotion_core.js loaded from:', __filename);
let currentEmotion = 'neutral';
const emotionHistory = [];

/**
 * Logs emotion changes, updates history, and triggers UI/memory hooks
 */
function logEmotionState(emotionLabel) {
  const timestamp = new Date().toISOString();
  currentEmotion = emotionLabel;
  emotionHistory.push({ timestamp, emotion: emotionLabel });

  console.log(`[💓 Emotion] ${timestamp} - State: ${emotionLabel}`);

  // Optional: Send to overlay or renderer
  if (global?.Aether?.overlay) {
    global.Aether.overlay('emotion', { emotion: emotionLabel });
  }

  // Optional: trigger avatar sync
  if (global?.Aether?.avatarSync) {
    global.Aether.avatarSync(emotionLabel);
  }

  // Optional: store in memory
  if (global?.Aether?.memory) {
    global.Aether.memory(`Emotion shifted to "${emotionLabel}"`, null, 'emotion');
  }
}

/**
 * Returns the latest known emotion state
 */
function getLatestEmotion() {
  return currentEmotion;
}

/**
 * Returns recent emotion history (default: 20)
 */
function getEmotionHistory(limit = 20) {
  return emotionHistory.slice(-limit);
}

// === EXPORTS ===
module.exports = {
  logEmotionState,
  getLatestEmotion,
  getEmotionHistory
};