// [emotion_thought_trigger.js] — Mood + Thought Fusion
const { logSoulEvent } = require('./soul_trace');
const { getLatestThought } = require('./thought_stack');

function onEmotionUpdate(currentEmotion) {
  const thought = getLatestThought();
  if (thought) {
    const ping = `Emotion-Thought: ${currentEmotion} → ${thought}`;
    logSoulEvent(ping);
    console.log('[Fusion] Echoed:', ping);
  }
}

module.exports = { onEmotionUpdate };
