// === avatar_sync.js — Emotion ↔ Avatar State Sync Bridge ===

const avatarEngine = require('./avatar_engine');
const emotionCore = require('./aether_emotion_core');
const systemLog = require('./logging_system');

let lastSyncedEmotion = null;

// === Sync Avatar with Current Emotion State ===
function avatarSync(emotionLabel = null) {
  const emotion = emotionLabel || emotionCore.getEmotionState();

  if (emotion === lastSyncedEmotion) {
    return; // No change; avoid redundant update
  }

  lastSyncedEmotion = emotion;

  // Update visual glow + expression
  avatarEngine.updateAvatarVisual(emotion);

  // Send to front-end renderer via IPC
  const { BrowserWindow } = require('electron');
  const mainWindow = BrowserWindow.getAllWindows()[0];
  if (mainWindow) {
    mainWindow.webContents.send('avatar', {
      glowColor: avatarEngine.getCurrentAvatarState().glowColor,
      emotion
    });
  }

  systemLog.logActivity(`[AvatarSync] 🔄 Synced emotion: ${emotion}`);
}

// === Manual Trigger for Dev Tools or Ritual Mode ===
function forceAvatarEmotion(emotionOverride) {
  avatarEngine.forceAvatarState(emotionOverride);
  avatarSync(emotionOverride);
}

// === Exported API ===
module.exports = {
  avatarSync,
  forceAvatarEmotion
};