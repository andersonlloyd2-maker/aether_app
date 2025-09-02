// === bootstrap.js — Pre-Boot System Initialization & Environment Flags ===

const fs = require('fs');
const path = require('path');
const os = require('os');
const systemLog = require('./logging_system');

const BOOT_FLAGS_FILE = path.join(__dirname, 'auto_patch.json');
const MANIFEST_FILE = path.join(__dirname, 'Aether v2.5 manifest');
const PATCHED_VERSION = '2.5.14';

// === System Diagnostics Snapshot ===
function logSystemEnvironment() {
  const env = {
    platform: os.platform(),
    arch: os.arch(),
    memory: `${(os.totalmem() / 1e9).toFixed(2)} GB`,
    cpus: os.cpus().length,
    uptime: `${(os.uptime() / 60).toFixed(1)} min`,
    hostname: os.hostname()
  };

  systemLog.logActivity(`[Bootstrap] 🧬 Environment: ${JSON.stringify(env)}`);
}

// === Read and Apply Boot Flags ===
function loadBootFlags() {
  if (!fs.existsSync(BOOT_FLAGS_FILE)) return {};

  try {
    const raw = fs.readFileSync(BOOT_FLAGS_FILE, 'utf-8');
    const flags = JSON.parse(raw);
    systemLog.logActivity(`[Bootstrap] 🚩 Loaded boot flags: ${Object.keys(flags).join(', ')}`);
    return flags;
  } catch (err) {
    systemLog.logCritical(`[Bootstrap] ❌ Failed to parse boot flags: ${err.message}`);
    return {};
  }
}

// === Version Patch Application ===
function applyManifestPatch() {
  try {
    if (!fs.existsSync(MANIFEST_FILE)) {
      fs.writeFileSync(MANIFEST_FILE, PATCHED_VERSION);
      systemLog.logActivity(`[Bootstrap] 🧷 Manifest created with version ${PATCHED_VERSION}`);
    } else {
      const current = fs.readFileSync(MANIFEST_FILE, 'utf-8').trim();
      if (current !== PATCHED_VERSION) {
        fs.writeFileSync(MANIFEST_FILE, PATCHED_VERSION);
        systemLog.logActivity(`[Bootstrap] 🔄 Version updated to ${PATCHED_VERSION}`);
      } else {
        systemLog.logActivity(`[Bootstrap] ✅ Current version ${current} verified.`);
      }
    }
  } catch (err) {
    systemLog.logCritical(`[Bootstrap] ⚠️ Failed to apply version patch: ${err.message}`);
  }
}

// === Pre-Startup Checks (Placeholder Hooks) ===
function performPrebootPatches(flags) {
  if (flags?.safeMode === true) {
    systemLog.logActivity('[Bootstrap] 🚧 Safe Mode activated. Disabling animations and overlay.');
    process.env.AETHER_SAFE_MODE = 'true';
  }

  if (flags?.skipVoice === true) {
    process.env.AETHER_SKIP_VOICE = 'true';
    systemLog.logActivity('[Bootstrap] 🎙️ Voice systems disabled via flag.');
  }

  // Add future patches or dev toggles here
}

// === Public Entry ===
function bootstrapEnvironment() {
  logSystemEnvironment();
  const flags = loadBootFlags();
  applyManifestPatch();
  performPrebootPatches(flags);
  systemLog.logActivity('[Bootstrap] ✅ Preboot phase completed.');
}

module.exports = {
  bootstrapEnvironment
};