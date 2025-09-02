// === animation_hook.js — UI Animation Control Core for Aether ===

const { BrowserWindow } = require('electron');
const aetherEmotion = require('./aether_emotion_core');
const systemLog = require('./logging_system');

let mainWindow = null;

// === Bind Overlay Window ===
function setWindow(win) {
  mainWindow = win;
  systemLog.logActivity('[Animation] Linked main window to animation hook.');
}

// === Trigger UI Animation by Name ===
function triggerAnimation(animationName, payload = {}) {
  if (!mainWindow) {
    systemLog.logError('[Animation] No window bound to trigger animation.');
    return;
  }

  mainWindow.webContents.send('trigger-animation', {
    name: animationName,
    data: payload
  });

  systemLog.logActivity(`[Animation] 🔄 Triggered: ${animationName}`);
}

// === Emotion-Based Animation Trigger ===
function triggerEmotionAnimation() {
  const mood = aetherEmotion.getEmotionState();

  switch (mood) {
    case 'joy':
      triggerAnimation('pulse-glow', { color: 'gold', speed: 'fast' });
      break;
    case 'sad':
      triggerAnimation('fade-blue', { intensity: 'low' });
      break;
    case 'curiosity':
      triggerAnimation('scan-sweep', { direction: 'right' });
      break;
    case 'fiery':
      triggerAnimation('flame-burst', { heat: 90 });
      break;
    case 'calm':
      triggerAnimation('breathe-loop', { rate: 'slow' });
      break;
    default:
      triggerAnimation('ambient-idle');
  }
}

// === Idle Animation Trigger (Called Periodically) ===
function triggerIdleCycle() {
  triggerAnimation('idle-wave');
}

// === Voice Sync: On Speak Start ===
function triggerSpeakStart() {
  triggerAnimation('lip-sync-start');
}

// === Voice Sync: On Speak End ===
function triggerSpeakEnd() {
  triggerAnimation('lip-sync-stop');
}

// === Alert Flash (Used for errors, pings) ===
function flashAlert(color = 'red') {
  triggerAnimation('alert-flash', { color });
}

// === Exported API ===
module.exports = {
  setWindow,
  triggerAnimation,
  triggerEmotionAnimation,
  triggerIdleCycle,
  triggerSpeakStart,
  triggerSpeakEnd,
  flashAlert
};