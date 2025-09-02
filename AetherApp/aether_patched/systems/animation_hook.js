// === animation_hook.js ===
// Triggers external tools or UI animations from emotion context

function triggerAnimation(emotion) {
  console.log('[🎬 Animation Hook] Triggering external FX for:', emotion.label);
  // Example: send WebSocket or IPC call to animation client
}

module.exports = { triggerAnimation };
