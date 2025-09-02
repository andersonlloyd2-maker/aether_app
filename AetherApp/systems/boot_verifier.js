// === boot_verifier.js — Aether Critical Boot File + Dependency Integrity Checker ===

const fs = require('fs');
const path = require('path');
const systemLog = require('./logging_system');

const REQUIRED_MODULES = [
  'aether_consciousness',
  'aether_core',
  'aether_emotion_core',
  'aether_memory_core',
  'aether_voice',
  'aether_thought',
  'aether_soulprint',
  'asre_engine',
  'avatar_engine',
  'belief_evolution',
  'llm_bridge'
];

const CORE_CONFIGS = [
  'behavior_tree.json',
  'archetypes_manifest.json',
  'auto_patch.json',
  'Aether v2.5 manifest'
];

// === Check That All Required Modules Exist ===
function verifyModules() {
  let missing = [];

  for (const module of REQUIRED_MODULES) {
    const fullPath = path.join(__dirname, `${module}.js`);
    if (!fs.existsSync(fullPath)) {
      missing.push(module);
    }
  }

  for (const config of CORE_CONFIGS) {
    const fullPath = path.join(__dirname, config);
    if (!fs.existsSync(fullPath)) {
      missing.push(config);
    }
  }

  if (missing.length > 0) {
    systemLog.logCritical(`[BootVerifier] ❌ Missing modules/configs: ${missing.join(', ')}`);
    throw new Error(`🛑 Aether boot failed — missing critical files: ${missing.join(', ')}`);
  } else {
    systemLog.logActivity(`[BootVerifier] ✅ All core modules and configs verified.`);
  }
}

// === Signature-Based Integrity Check (Optional) ===
function verifyChecksums() {
  // Placeholder: You could later implement file hash checks here
  return true;
}

// === Run All Verifications (Called on Startup) ===
function runBootVerifier() {
  try {
    verifyModules();
    verifyChecksums();
    systemLog.logActivity('[BootVerifier] 🔐 System integrity check passed.');
    return true;
  } catch (err) {
    console.error(err.message);
    return false;
  }
}

// === Exported API ===
module.exports = {
  runBootVerifier
};