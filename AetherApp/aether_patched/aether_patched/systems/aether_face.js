// aether_face.js
const fs = require('fs');
const path = require('path');

let currentState = {
  emotion: 'neutral',
  overlay: 'default'
};

function updateFace(emotionState) {
  currentState.emotion = emotionState.label || 'neutral';
  currentState.overlay = getOverlayForEmotion(currentState.emotion);

  console.log(`[Face] Expression: ${currentState.emotion}, Overlay: ${currentState.overlay}`);

  // Simulate SVG update via file (used by front-end overlay)
  const overlayPath = path.join(__dirname, 'svg_overlay.json');
  fs.writeFileSync(overlayPath, JSON.stringify(currentState, null, 2));
}

function getOverlayForEmotion(emotion) {
  const mapping = {
    curious: 'svg_eye_glow_purple',
    alert: 'svg_red_alert_flare',
    sad: 'svg_teardrop_trace',
    happy: 'svg_sparkle',
    neutral: 'svg_neutral_idle'
  };
  return mapping[emotion] || 'svg_neutral_idle';
}

module.exports = { updateFace };
