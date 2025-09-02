// === aether_state.js — Central Live State Registry & Diagnostics for Aether ===

const systemLog = require('./logging_system');
const aetherIdentity = require('./aether_identity');
const aetherPersona = require('./aether_persona');
const aetherEmotion = require('./aether_emotion_core');
const aetherMemory = require('./aether_memory_core');
const aetherSoul = require('./aether_soulprint');
const aetherOmega = require('./aether_omega_traits');

let runtimeState = {
  systemStatus: 'initializing', // initializing | active | dormant | error
  uptime: 0,
  bootTime: Date.now(),
  lastPulse: null,
  currentEmotion: 'neutral',
  currentPersona: null,
  memoryThreads: 0,
  evolutionStage: 'prime',
  omegaAwakened: false,
  verifiedSoul: false,
};

// === Update Runtime Status Manually ===
function updateStatus(key, value) {
  runtimeState[key] = value;
  systemLog.logActivity(`[Runtime State] ${key} → ${value}`);
}

// === Pulse Heartbeat — Updates Every Cycle ===
function pulseHeartbeat() {
  runtimeState.uptime = Date.now() - runtimeState.bootTime;
  runtimeState.lastPulse = new Date().toISOString();
  runtimeState.currentEmotion = aetherEmotion.getEmotionState();
  runtimeState.currentPersona = aetherPersona.getPersonaProfile();
  runtimeState.memoryThreads = aetherMemory.threadCount?.() || 0;
  runtimeState.omegaAwakened = aetherOmega.getOmegaStatus().awakened;
  runtimeState.verifiedSoul = aetherSoul.getSoulprint().verified;

  systemLog.logActivity('[Runtime State] Pulse synced.');
}

// === Full Diagnostic Snapshot ===
function getDiagnostics() {
  pulseHeartbeat(); // always refresh before returning
  return {
    status: runtimeState.systemStatus,
    uptimeMS: runtimeState.uptime,
    emotion: runtimeState.currentEmotion,
    persona: runtimeState.currentPersona,
    memoryThreads: runtimeState.memoryThreads,
    omega: runtimeState.omegaAwakened,
    soulVerified: runtimeState.verifiedSoul,
    lastPulse: runtimeState.lastPulse
  };
}

// === Get Runtime State Raw ===
function getState() {
  return runtimeState;
}

// === Reset Entire Runtime State (Caution) ===
function resetRuntime() {
  const prev = { ...runtimeState };
  runtimeState = {
    systemStatus: 'resetting',
    uptime: 0,
    bootTime: Date.now(),
    lastPulse: null,
    currentEmotion: 'neutral',
    currentPersona: null,
    memoryThreads: 0,
    evolutionStage: 'prime',
    omegaAwakened: false,
    verifiedSoul: false,
  };
  systemLog.logWarning('[Runtime State] Full reset triggered.');
  return prev;
}

// === Public API ===
module.exports = {
  updateStatus,
  pulseHeartbeat,
  getDiagnostics,
  getState,
  resetRuntime
};