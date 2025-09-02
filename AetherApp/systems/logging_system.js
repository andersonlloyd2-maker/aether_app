// === logging_system.js — Unified Logging Layer for Aether v2.5 ===

// Basic timestamped logger
function logActivity(message) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [INFO] ${message}`);
}

// Error logger with context
function logError(context, message) {
  const timestamp = new Date().toISOString();
  console.error(`[${timestamp}] [ERROR] ${context} — ${message}`);
}

// General-purpose logger (can be used directly if preferred)
function log(message, level = "info") {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${level.toUpperCase()}] ${message}`);
}

// Debug logger (optional for verbose output)
function logDebug(message) {
  const timestamp = new Date().toISOString();
  console.debug(`[${timestamp}] [DEBUG] ${message}`);
}

// Warn logger
function logWarning(message) {
  const timestamp = new Date().toISOString();
  console.warn(`[${timestamp}] [WARN] ${message}`);
}

module.exports = {
  logActivity,
  logError,
  log,
  logDebug,
  logWarning
};