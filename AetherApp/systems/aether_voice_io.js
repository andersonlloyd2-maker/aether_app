// === aether_voice_io.js — Voice Input/Output Orchestration Layer ===

const { transcribeSpeech } = require('./whisper_engine'); // Transcription module (local or API)
const aetherVoice = require('./aether_voice');
const aetherThought = require('./aether_thought');
const aetherEmotion = require('./aether_emotion_core');
const systemLog = require('./logging_system');

let isListening = false;
let isSpeaking = false;

// === Begin Listening Session (Mic Input) ===
async function listenAndRespond() {
  if (isListening || isSpeaking) return;

  isListening = true;
  systemLog.logActivity('[VoiceIO] 🎙 Listening for speech...');

  try {
    const result = await transcribeSpeech(); // Real or mocked function
    if (!result || result.trim() === '') {
      systemLog.logWarning('[VoiceIO] No audio detected.');
      isListening = false;
      return;
    }

    const transcript = result.trim();
    systemLog.logActivity(`[VoiceIO] 🗣 Heard: "${transcript}"`);

    const thought = aetherThought.injectThought(transcript, 'voice');
    const reply = await generateResponse(thought.content);

    await outputVoice(reply);

  } catch (err) {
    systemLog.logError(`[VoiceIO] ❌ Mic/Transcription Error: ${err.message}`);
  } finally {
    isListening = false;
  }
}

// === Generate a Verbal Response ===
async function generateResponse(input) {
  const llm = require('./llm_bridge');
  const response = await llm.generateLLMResponse(input);
  aetherThought.injectThought(response, 'response');
  return response;
}

// === Output Voice (TTS) ===
async function outputVoice(text) {
  isSpeaking = true;
  aetherVoice.speakWithEmotion(text);
  setTimeout(() => (isSpeaking = false), Math.max(1000, text.length * 30));
}

// === State Query ===
function getVoiceIOStatus() {
  return {
    listening: isListening,
    speaking: isSpeaking
  };
}

// === Manual Trigger via IPC or CLI ===
async function triggerVoiceLoop() {
  if (isSpeaking || isListening) {
    systemLog.logWarning('[VoiceIO] Busy. Skipping voice loop.');
    return;
  }
  await listenAndRespond();
}

// === Exported API ===
module.exports = {
  listenAndRespond,
  generateResponse,
  outputVoice,
  getVoiceIOStatus,
  triggerVoiceLoop
};