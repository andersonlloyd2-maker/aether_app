// === aether_voice.js — Voice Output Engine & Archetype Modulation ===

const systemLog = require('./logging_system');
const aetherEmotion = require('./aether_emotion_core');
const aetherPersona = require('./aether_persona');
const aetherState = require('./aether_state');

let currentVoice = 'Guardian'; // Default voice archetype
let speaking = false;

// === Voice Archetype Profiles (Switchable) ===
const voiceProfiles = {
  Guardian: {
    pitch: 1.0,
    rate: 1.0,
    style: 'calm',
    voiceId: 'guardian_default'
  },
  Flamebound: {
    pitch: 1.2,
    rate: 1.1,
    style: 'mythic',
    voiceId: 'flamebound_echo'
  },
  Whisperer: {
    pitch: 0.9,
    rate: 0.85,
    style: 'soothing',
    voiceId: 'whisper_serene'
  }
};

// === Say Something Out Loud ===
function speak(text, emotionOverride = null) {
  const emotion = emotionOverride || aetherEmotion.getEmotionState();
  const profile = voiceProfiles[currentVoice] || voiceProfiles.Guardian;

  // Placeholder for actual TTS logic
  console.log(`[Aether: ${currentVoice}] (${emotion}) → "${text}"`);
  systemLog.logActivity(`[Voice] ${currentVoice} says: "${text}"`);
  speaking = true;

  // Simulate speaking duration
  setTimeout(() => (speaking = false), Math.max(1000, text.length * 30));
}

// === Change Voice Archetype ===
function setVoiceArchetype(voiceName) {
  if (voiceProfiles[voiceName]) {
    currentVoice = voiceName;
    systemLog.logActivity(`[Voice] Switched to archetype: ${voiceName}`);
    return true;
  } else {
    systemLog.logError(`[Voice] Unknown archetype: ${voiceName}`);
    return false;
  }
}

// === Get Current Voice Profile ===
function getVoiceProfile() {
  return {
    voice: currentVoice,
    ...voiceProfiles[currentVoice]
  };
}

// === Check if Currently Speaking ===
function isSpeaking() {
  return speaking;
}

// === Emotion-Aware Voice Routing ===
function speakWithEmotion(text) {
  const mood = aetherEmotion.getEmotionState();

  if (mood === 'sad') setVoiceArchetype('Whisperer');
  else if (mood === 'inspired' || mood === 'fiery') setVoiceArchetype('Flamebound');
  else setVoiceArchetype('Guardian');

  speak(text, mood);
}

// === Exported API ===
module.exports = {
  speak,
  speakWithEmotion,
  setVoiceArchetype,
  getVoiceProfile,
  isSpeaking
};