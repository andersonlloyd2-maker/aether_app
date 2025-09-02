// === voice_manager.js — Aether Voice Interface Controller (v2.6) ===

const tts = require('./tts_output');
const whisper = require('./whisper_engine');
const log = require('./logging_system');

// Core state
let currentHandler = null;
let isListening = false;

// === Enable System ===
// Basic readiness handshake for main.js boot sequence
function enable() {
  log.logActivity('[VoiceManager] System interface enabled.');
  // Optionally, preload any assets or do voice system health checks here
}

// === Launch Voice Interface ===
// Connects input/output streams and sets the active callback handler
function launchVoiceInterface(handler) {
  if (typeof handler !== 'function') {
    log.logError('VoiceManager', 'Invalid handler passed to launchVoiceInterface');
    return;
  }

  currentHandler = handler;

  // Start microphone capture via Whisper
  whisper.startListening((transcription) => {
    log.logActivity(`[VoiceManager] Heard: "${transcription}"`);
    if (currentHandler) {
      currentHandler(transcription);
    }
  });

  isListening = true;
  log.logActivity('[VoiceManager] Voice interface launched and listening.');
}

// === Respond with Voice ===
// Sends TTS response to output system
function respondWithVoice(response) {
  if (!response || typeof response !== 'string') {
    log.logError('VoiceManager', 'Invalid response string passed to respondWithVoice');
    return;
  }

  tts.speak(response);
  log.logActivity(`[VoiceManager] Responded: "${response}"`);
}

// === Stop Listening ===
function stopVoiceInterface() {
  whisper.stopListening?.();
  isListening = false;
  log.logActivity('[VoiceManager] Voice interface stopped.');
}

// === Get Status ===
function isVoiceActive() {
  return isListening;
}

// === Export Interface ===
module.exports = {
  enable,
  launchVoiceInterface,
  respondWithVoice,
  stopVoiceInterface,
  isVoiceActive,
};
