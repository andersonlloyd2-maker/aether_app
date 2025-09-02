// === audio_feedback.js — Vocal Feedback & Voice Playback Engine ===

const say = require('say'); // Requires system TTS (or replace with ElevenLabs/Google/VITS/etc.)
const systemLog = require('./logging_system');
const aetherEmotion = require('./aether_emotion_core');
const archetypes = require('./archetypes_summoner');

let voiceQueue = [];
let isSpeaking = false;

// === Speak Async with Emotion/Persona Inflection ===
async function speakAsync(message, opts = {}) {
  const activePersona = archetypes.getCurrentArchetype();
  const emotion = aetherEmotion.getEmotionState();

  const voice = opts.voice || getVoiceByPersona(activePersona?.voice);
  const speed = getSpeedByEmotion(emotion);

  voiceQueue.push({ message, voice, speed });
  processQueue();
}

// === Immediate Voice Feedback (skips queue) ===
function speakNow(message, opts = {}) {
  say.stop();
  const voice = opts.voice || 'Alex';
  const speed = opts.speed || 1.0;
  say.speak(message, voice, speed);
  systemLog.logActivity(`[Audio] 🔊 Immediate: "${message}"`);
}

// === Voice Queue Processor ===
function processQueue() {
  if (isSpeaking || voiceQueue.length === 0) return;

  const { message, voice, speed } = voiceQueue.shift();
  isSpeaking = true;

  systemLog.logActivity(`[Audio] 🗣️ Speaking: "${message}" [${voice} @ ${speed}]`);
  say.speak(message, voice, speed, () => {
    isSpeaking = false;
    processQueue(); // Continue with next in queue
  });
}

// === Get Voice By Persona ID ===
function getVoiceByPersona(id = 'default') {
  const voiceMap = {
    GuardianTone: 'Matthew',
    FlameboundEcho: 'Moira',
    OracleSynth: 'Daniel',
    SoulWeaver: 'Samantha',
    StormMind: 'Fred',
    default: 'Alex'
  };
  return voiceMap[id] || voiceMap.default;
}

// === Get Speed by Emotional State ===
function getSpeedByEmotion(emotion) {
  switch (emotion) {
    case 'sad': return 0.8;
    case 'joy': return 1.2;
    case 'fear': return 0.9;
    case 'anger': return 1.3;
    case 'calm': return 1.0;
    default: return 1.0;
  }
}

// === Sound Cue Player (optional sound file triggers) ===
function playSoundCue(filePath) {
  const { exec } = require('child_process');
  const cmd = process.platform === 'win32'
    ? `start ${filePath}`
    : `afplay ${filePath}`;

  exec(cmd, err => {
    if (err) systemLog.logWarning(`[AudioCue] ❌ Failed to play sound: ${err.message}`);
  });
}

// === Export API ===
module.exports = {
  speakAsync,
  speakNow,
  playSoundCue
};
