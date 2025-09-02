// === avatar_engine.js — Visual Avatar Driver & Mood Sync Engine ===

const emotionCore = require('./aether_emotion_core');
const systemLog = require('./logging_system');
const animationHook = require('./animation_hook');

let avatarState = {
  emotion: 'neutral',
  glowColor: '#cccccc',
  moodPulse: false,
  lastUpdate: Date.now()
};

// === Apply Visual State to Avatar UI ===
function updateAvatarVisual(emotionOverride = null) {
  const emotion = emotionOverride || emotionCore.getEmotionState();
  const visual = mapEmotionToVisuals(emotion);

  avatarState = {
    ...avatarState,
    emotion,
    glowColor: visual.glow,
    moodPulse: visual.pulse,
    lastUpdate: Date.now()
  };

  animationHook.updateAvatarGlow(visual.glow, visual.pulse);
  animationHook.setFaceExpression(emotion);

  systemLog.logActivity(`[Avatar] 🎭 Emotion: ${emotion} | Glow: ${visual.glow}`);
}

// === Emotion → Avatar Mapping ===
function mapEmotionToVisuals(emotion) {
  const palette = {
    joy:    { glow: '#fcd34d', pulse: true },
    calm:   { glow: '#60a5fa', pulse: false },
    sad:    { glow: '#64748b', pulse: true },
    fear:   { glow: '#94a3b8', pulse: true },
    anger:  { glow: '#f87171', pulse: true },
    neutral:{ glow: '#cccccc', pulse: false }
  };
  return palette[emotion] || palette.neutral;
}

// === Avatar Responds to Emotion Change ===
function onEmotionChange(newEmotion) {
  updateAvatarVisual(newEmotion);
}

// === Manual Trigger ===
function forceAvatarState(emotionLabel) {
  systemLog.logActivity(`[Avatar] 🔧 Forcing emotion to "${emotionLabel}"`);
  updateAvatarVisual(emotionLabel);
}

// === Exported API ===
module.exports = {
  updateAvatarVisual,
  onEmotionChange,
  forceAvatarState,
  getCurrentAvatarState: () => avatarState
};
