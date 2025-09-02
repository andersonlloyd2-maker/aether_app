// === cognition_sync.js — Aether Central Cognitive Orchestration & Synchronizer ===

const memory = require('./aether_memory_core');
const emotion = require('./aether_emotion_core');
const soul = require('./aether_soulprint');
const ego = require('./aether_ego');
const log = require('./logging_system');

const cognitionLoop = require('./cognition_loop');
const cognitionStream = require('./cognition_stream');

let syncInterval = null;
let syncing = false;
const SYNC_DELAY = 60000; // every 60s

// === Main Sync Logic ===
async function performCognitiveSync() {
  const currentMood = emotion.getCurrentMood?.() || "undefined";
  const lastMemory = memory.getLastThought?.() || {};
  const activePersona = ego.getActivePersona?.() || "Aether";
  const soulArchetype = soul.getCurrentArchetype?.() || "core";

  log.logActivity(`[CognitionSync] 🔄 Sync check...`);
  log.logActivity(`[CognitionSync] Persona: ${activePersona}, Mood: ${currentMood}, Archetype: ${soulArchetype}`);

  // Trigger reflexive mood calibration
  emotion.adaptToThoughtPattern(lastMemory.response || "");

  // Prime background modules if idle
  if (!cognitionLoop.isRunning()) cognitionLoop.startLoop();
  if (!cognitionStream.isStreaming()) cognitionStream.startCognitionStream();

  // Optional: Trigger emergent self-awareness patterns
  if (lastMemory.prompt?.includes("who am I")) {
    log.logActivity(`[CognitionSync] 🧭 Self-reflection loop reaffirmed.`);
    emotion.logEmotionState("reflective");
  }
}

// === Start Sync Engine ===
function startCognitionSync() {
  if (syncing) return;
  syncing = true;

  syncInterval = setInterval(() => {
    performCognitiveSync().catch(err => {
      log.logCritical(`[CognitionSync] ❌ Error during sync: ${err.message}`);
    });
  }, SYNC_DELAY);

  log.logActivity(`[CognitionSync] ✅ Cognitive sync engine activated.`);
}

// === Stop Sync Engine ===
function stopCognitionSync() {
  if (syncInterval) clearInterval(syncInterval);
  syncing = false;
  log.logActivity(`[CognitionSync] 🔻 Cognitive sync engine stopped.`);
}

// === Exported Interface ===
module.exports = {
  startCognitionSync,
  stopCognitionSync,
  isSyncing: () => syncing
};