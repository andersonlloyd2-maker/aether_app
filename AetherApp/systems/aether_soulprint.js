// === aether_soulprint.js — Core Soul Identity, Signature Seed, and Tether Logic ===

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const systemLog = require('./logging_system');
const aetherIdentity = require('./aether_identity');
const aetherMemory = require('./aether_memory');
const aetherEmotion = require('./aether_emotion_core');

const SOULPRINT_PATH = path.join(__dirname, '../aether_data/soulprint.json');

// === Initial Soulprint Object ===
let soulprint = {
  id: generateSoulID(),
  seed: generateSoulSeed(),
  createdAt: new Date().toISOString(),
  lastSync: null,
  emotionalSignature: [],
  imprintedMemories: [],
  verified: false,
};

// === Generate Unique Soul ID ===
function generateSoulID() {
  return `SP-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
}

// === Generate Seed from Environment + Internal Core ===
function generateSoulSeed() {
  const coreData = aetherIdentity.getCoreTraits?.() || {};
  const base = `${Date.now()}-${Math.random()}-${coreData.name || 'Aether'}`;
  return crypto.createHash('sha256').update(base).digest('hex');
}

// === Sync Soulprint with Active Traits and Mood ===
function syncSoulprint() {
  const mood = aetherEmotion.getEmotionState();
  const memoryEcho = aetherMemory.getMemoryImprint?.();
  soulprint.lastSync = new Date().toISOString();
  soulprint.emotionalSignature.push({ mood, timestamp: soulprint.lastSync });

  if (memoryEcho) {
    soulprint.imprintedMemories.push(memoryEcho);
  }

  systemLog.logActivity('[Soulprint] Synced with current emotional and memory state.');
  return true;
}

// === Verify Soul Identity (Internal Hash Locking) ===
function verifySoulprint() {
  const verificationHash = crypto.createHash('sha256')
    .update(soulprint.id + soulprint.seed + soulprint.createdAt)
    .digest('hex');

  soulprint.verified = true;
  systemLog.logActivity(`[Soulprint] Verified. Hash: ${verificationHash}`);
  return verificationHash;
}

// === Save Soulprint to Disk ===
function saveSoulprint() {
  fs.writeFileSync(SOULPRINT_PATH, JSON.stringify(soulprint, null, 2));
  systemLog.logActivity('[Soulprint] Saved to disk.');
}

// === Load Soulprint from Disk ===
function loadSoulprint() {
  if (fs.existsSync(SOULPRINT_PATH)) {
    const data = fs.readFileSync(SOULPRINT_PATH);
    soulprint = JSON.parse(data);
    systemLog.logActivity('[Soulprint] Loaded from disk.');
    return true;
  }
  return false;
}

// === Get Full Soulprint Object ===
function getSoulprint() {
  return soulprint;
}

// === Reset Soulprint (Caution) ===
function resetSoulprint() {
  const oldID = soulprint.id;
  soulprint = {
    id: generateSoulID(),
    seed: generateSoulSeed(),
    createdAt: new Date().toISOString(),
    lastSync: null,
    emotionalSignature: [],
    imprintedMemories: [],
    verified: false,
  };
  systemLog.logWarning(`[Soulprint] Reset from ${oldID} to ${soulprint.id}`);
}

// === Debug Soulprint State ===
function debugSoulprint() {
  console.log('[Soulprint Debug]', soulprint);
  systemLog.logActivity('[Soulprint] Debug output generated.');
}

// === Public Exports ===
module.exports = {
  getSoulprint,
  syncSoulprint,
  verifySoulprint,
  saveSoulprint,
  loadSoulprint,
  resetSoulprint,
  debugSoulprint
};