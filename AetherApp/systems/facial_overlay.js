// === facial_overlay.js ===
// Placeholder for linking to animated SVG or avatar overlay

function animateFace(emotion) {
  const map = {
    curious: '👀✨',
    alert: '😨⚠️',
    calm: '😊🌿',
    neutral: '😐'
  };
  const face = map[emotion.label] || '🤖';
  console.log(`[🎭 Face] ${face}`);
}

module.exports = { animateFace };
