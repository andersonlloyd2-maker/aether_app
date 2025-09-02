// === audio_input.js — Unified Microphone Input Stream Manager ===

const mic = require('mic');
const fs = require('fs');
const path = require('path');
const systemLog = require('./logging_system');

let micInstance = null;
let micInputStream = null;

const AUDIO_DIR = './temp/';
const AUDIO_FILENAME = 'aether_voice_capture.wav';
const AUDIO_PATH = path.join(AUDIO_DIR, AUDIO_FILENAME);

// === Start Microphone Capture ===
function startAudioCapture(callbackOnSilence) {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  micInstance = mic({
    rate: '16000',
    channels: '1',
    debug: false,
    exitOnSilence: 5
  });

  micInputStream = micInstance.getAudioStream();
  const outputStream = fs.createWriteStream(AUDIO_PATH);

  systemLog.logActivity('[AudioInput] 🎙️ Starting audio capture...');

  micInputStream.on('data', data => {
    outputStream.write(data);
  });

  micInputStream.on('error', err => {
    systemLog.logError(`[AudioInput] ❌ Error: ${err.message}`);
    stopAudioCapture();
  });

  micInputStream.on('silence', () => {
    systemLog.logActivity('[AudioInput] 🤫 Silence detected. Finalizing stream.');
    outputStream.end();
    micInstance.stop();
    if (callbackOnSilence) callbackOnSilence(AUDIO_PATH);
  });

  micInstance.start();
}

// === Stop Audio Capture ===
function stopAudioCapture() {
  if (micInstance) micInstance.stop();
  systemLog.logActivity('[AudioInput] 🛑 Audio capture stopped.');
}

// === Export Path for Later Use ===
function getAudioFilePath() {
  return AUDIO_PATH;
}

// === Export API ===
module.exports = {
  startAudioCapture,
  stopAudioCapture,
  getAudioFilePath
};