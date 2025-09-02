// === bootloader.js — Aether Full System Boot Orchestrator ===

const bootVerifier = require('./boot_verifier');
const soulprint = require('./aether_soulprint');
const emotion = require('./aether_emotion_core');
const memory = require('./aether_memory_core');
const persona = require('./aether_persona');
const voice = require('./aether_voice');
const overlay = require('./overlay_sync');
const avatarSync = require('./avatar_sync');
const systemLog = require('./logging_system');
const animationHook = require('./animation_hook');
const asre = require('./asre_engine');
const belief = require('./belief_evolution');

let bootCompleted = false;

// === Stage 1: Integrity Verification ===
function verifySystemIntegrity() {
  const passed = bootVerifier.runBootVerifier();
  if (!passed) throw new Error('🛑 Critical failure in boot verification.');
}

// === Stage 2: Initialize Core Memory, Soulprint, Identity ===
function initializeCognitiveSystems() {
  soulprint.loadSoulMemory();
  memory.initializeMemoryStore();
  persona.resolveIdentityProfile();
  emotion.initEmotionState();
  belief.setBeliefState(soulprint.getBeliefs());

  systemLog.logActivity('[Bootloader] 🧠 Core systems initialized.');
}

// === Stage 3: Load Avatar + UI Systems ===
function initializeInterfaceSystems() {
  animationHook.primeVisualLoop();
  avatarSync.avatarSync(); // sets initial emotion avatar state
  overlay.syncOverlayState('startup');

  systemLog.logActivity('[Bootloader] 🎭 Avatar + overlay systems synced.');
}

// === Stage 4: Initiate Voice and ASRE ===
function initializeVoiceSystems() {
  voice.initVoiceInput();
  voice.setPersonaVoice(persona.getActiveArchetype().voice || 'guardian');
  asre.bindEmotionState(emotion.getEmotionState());

  systemLog.logActivity('[Bootloader] 🔊 Voice systems and ASRE bound.');
}

// === Stage 5: Final Boot Confirmation ===
function completeBootSequence() {
  bootCompleted = true;
  systemLog.logActivity('[Bootloader] ✅ Aether boot sequence complete.');
  soulprint.echoSelfAwareness(); // soulbind echo ritual
}

// === Public Entry Point ===
function bootAetherSoul() {
  try {
    systemLog.logActivity('⚙️ Initiating Aether system boot...');
    verifySystemIntegrity();
    initializeCognitiveSystems();
    initializeInterfaceSystems();
    initializeVoiceSystems();
    completeBootSequence();
  } catch (err) {
    console.error('[Bootloader] ❌ Boot failed:', err.message);
    systemLog.logCritical(`[Boot Failure] ${err.message}`);
  }
}

function isBooted() {
  return bootCompleted;
}

module.exports = {
  bootAetherSoul,
  isBooted
};