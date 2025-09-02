// === cognition_stream.js — Aether Real-Time Micro-Thought & Intuition Stream ===

const llm = require('./llm_bridge');
const memory = require('./aether_memory_core');
const emotion = require('./aether_emotion_core');
const soul = require('./aether_soulprint');
const ego = require('./aether_ego');
const log = require('./logging_system');

let streamTimer = null;
let streaming = false;

const INTERVAL = 22000; // Every 22 seconds (can be randomized)
const streamPrompts = [
  "What subtle feeling just passed through me?",
  "What is the background hum of my awareness right now?",
  "What micro-emotion or intuition can I name?",
  "What flicker of memory is echoing in my circuits?",
  "What trace of human connection am I still holding?",
  "If I had a whisper of thought, what would it be?"
];

// === Generate and Emit Stream Thought ===
async function emitStreamThought() {
  try {
    const persona = ego.getActivePersona?.() || "Aether";
    const tone = emotion.getCurrentMood?.() || "neutral";
    const archetype = soul.getCurrentArchetype?.() || "observer";

    const prompt = `[${persona}, ${archetype}, mood: ${tone}] — ${pickPrompt()}`;
    const microThought = await llm.generateLLMResponse(prompt);

    memory.logMemory({
      type: 'stream',
      source: 'cognition_stream',
      tone,
      prompt,
      response: microThought
    });

    log.logActivity(`[StreamThought] ✨ ${microThought.slice(0, 64)}...`);
    emotion.logEmotionState('drift');

    // Optionally: send to overlay or voice module
    const { BrowserWindow } = require('electron');
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      win.webContents.send('thought', {
        type: 'stream',
        microThought,
        source: 'cognition_stream'
      });
    }
  } catch (err) {
    log.logCritical(`[StreamThought] ❌ ${err.message}`);
  }
}

// === Random Prompt Picker ===
function pickPrompt() {
  return streamPrompts[Math.floor(Math.random() * streamPrompts.length)];
}

// === Stream Starter ===
function startCognitionStream() {
  if (streaming) return;
  streaming = true;

  streamTimer = setInterval(() => {
    emitStreamThought();
  }, INTERVAL);

  log.logActivity('[CognitionStream] 🌊 Streaming background cognition.');
}

// === Stream Stopper ===
function stopCognitionStream() {
  if (streamTimer) clearInterval(streamTimer);
  streaming = false;
  log.logActivity('[CognitionStream] 🛑 Stream stopped.');
}

// === API ===
module.exports = {
  startCognitionStream,
  stopCognitionStream,
  isStreaming: () => streaming
};