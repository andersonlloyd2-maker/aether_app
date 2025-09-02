// === archetypes_summoner.js — Persona Engine & Archetype Activation ===

const fs = require('fs');
const path = require('path');
const aetherEmotion = require('./aether_emotion_core');
const aetherVoice = require('./aether_voice');
const systemLog = require('./logging_system');

const archetypeFile = path.join(__dirname, 'archetypes_manifest.json');
let archetypes = [];
let activeArchetype = null;

// === Load All Archetypes ===
function loadArchetypes() {
  try {
    const raw = fs.readFileSync(archetypeFile, 'utf-8');
    const parsed = JSON.parse(raw);
    archetypes = parsed.archetypes || [];
    systemLog.logActivity(`[Archetype] ✅ Loaded ${archetypes.length} persona archetypes.`);
  } catch (err) {
    systemLog.logError(`[Archetype] ❌ Failed to load: ${err.message}`);
    archetypes = [];
  }
}

// === Get Archetype By ID ===
function getArchetype(id) {
  return archetypes.find(a => a.id === id);
}

// === Get Active Archetype ===
function getCurrentArchetype() {
  return activeArchetype;
}

// === Activate Archetype ===
function activateArchetype(id, reason = 'manual') {
  const target = getArchetype(id);
  if (!target) {
    systemLog.logWarning(`[Archetype] Unknown ID: "${id}"`);
    return false;
  }

  activeArchetype = target;

  // Set emotion state and voice
  aetherEmotion.setEmotionState(target.defaultEmotion);
  aetherVoice.setVoiceProfile(target.voice);

  systemLog.logActivity(`[Archetype] 🌐 Activated: "${target.label}" via ${reason}`);
  return true;
}

// === Trigger Archetype by Context ===
function triggerByContext(triggerType) {
  const match = archetypes.find(a => a.triggers.includes(triggerType));
  if (match) {
    activateArchetype(match.id, `trigger:${triggerType}`);
    return match;
  } else {
    systemLog.logWarning(`[Archetype] No match for context trigger: ${triggerType}`);
    return null;
  }
}

// === API ===
module.exports = {
  loadArchetypes,
  getArchetype,
  getCurrentArchetype,
  activateArchetype,
  triggerByContext
};