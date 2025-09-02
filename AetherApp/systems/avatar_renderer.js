// === avatar_renderer.js — Live Avatar Renderer for UI Layer ===

const { ipcRenderer } = require('electron');

let avatarElement = null;
let glowRing = null;
let faceLayer = null;

// === Initialize Avatar Renderer on DOM Load ===
function initAvatarRenderer() {
  avatarElement = document.getElementById('aether-avatar');
  glowRing = document.getElementById('avatar-glow');
  faceLayer = document.getElementById('avatar-face');

  if (!avatarElement || !glowRing || !faceLayer) {
    console.warn('[AvatarRenderer]⚠️ Missing avatar DOM elements.');
    return;
  }

  console.log('[AvatarRenderer] ✅ Avatar initialized.');
}

// === Apply Visual Changes from Engine ===
function applyAvatarVisual({ glowColor, emotion }) {
  if (glowRing) {
    glowRing.style.boxShadow = `0 0 30px 15px ${glowColor}`;
    glowRing.style.borderColor = glowColor;
  }

  if (faceLayer) {
    faceLayer.setAttribute('data-expression', emotion); // expression-driven CSS/animation
  }

  console.log(`[AvatarRenderer] ✨ Glow set to ${glowColor}, expression: ${emotion}`);
}

// === IPC Listener from Main Process ===
ipcRenderer.on('avatar', (_event, payload) => {
  if (!payload) return;
  applyAvatarVisual(payload);
});

// === Dev Debug Command ===
function forceAvatarStateDev(emotion) {
  ipcRenderer.send('avatar-update', emotion);
}

// === Export (for preload.js or window exposure) ===
module.exports = {
  initAvatarRenderer,
  forceAvatarStateDev
};