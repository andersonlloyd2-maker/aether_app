// === aether_face.js — Avatar Emotion Engine + Overlay Control ===

const fs = require('fs');
const path = require('path');
const { BrowserWindow } = require('electron');

let currentState = {
  emotion: 'neutral',
  overlay: 'svg_neutral_idle',
  intensity: 0.5
};

const overlayFile = path.join(__dirname, 'svg_overlay.json');

/**
 * Updates the avatar face and GUI overlay based on emotional state.
 * @param {Object} emotionState - { label: 'joy', score: 0.82 }
 */
function updateFace(emotionState = {}) {
  const emotion = emotionState.label || 'neutral';
  const score = typeof emotionState.score === 'number' ? emotionState.score : 0.5;

  currentState.emotion = emotion;
  currentState.overlay = getOverlayForEmotion(emotion);
  currentState.intensity = Math.max(0, Math.min(score, 1));

  try {
    fs.writeFileSync(overlayFile, JSON.stringify(currentState, null, 2));
    console.log(`[AetherFace] Avatar: ${emotion}, Overlay: ${currentState.overlay} (${score})`);

    // Send to renderer GUI if active
    const win = BrowserWindow.getAllWindows()[0];
    if (win && win.webContents) {
      win.webContents.send('avatar-update', { ...currentState });
    }
  } catch (err) {
    console.error('[AetherFace] Overlay write failed:', err);
  }
}

/**
 * Maps emotion to avatar visual overlay.
 */
function getOverlayForEmotion(emotion = 'neutral') {
  const map = {
    joy: 'svg_sparkle',
    sadness: 'svg_teardrop_trace',
    anger: 'svg_red_alert_flare',
    curiosity: 'svg_eye_glow_purple',
    love: 'svg_pulse_heartlight',
    surprise: 'svg_flash_shock',
    neutral: 'svg_neutral_idle'
  };
  return map[emotion] || 'svg_neutral_idle';
}

module.exports = {
  updateFace
};