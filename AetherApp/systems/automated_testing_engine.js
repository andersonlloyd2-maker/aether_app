// === automated_testing_engine.js — Aether Automated Diagnostic + Regression Test Suite ===

const fs = require('fs');
const path = require('path');
const systemLog = require('./logging_system');
const modulesToTest = [
  'aether_core',
  'aether_thought',
  'aether_emotion_core',
  'aether_memory_core',
  'aether_voice',
  'asre_engine',
  'asre_loop',
  'audio_feed',
  'avatar_sync',
  'animation_hook'
];

let testResults = [];

function runAllTests() {
  testResults = [];

  systemLog.logActivity('[🧪 TestEngine] Starting diagnostic pass...');

  modulesToTest.forEach(moduleName => {
    try {
      const mod = require(`./${moduleName}`);
      if (typeof mod === 'object' || typeof mod === 'function') {
        testResults.push({ module: moduleName, status: '✅ Passed' });
      } else {
        testResults.push({ module: moduleName, status: '⚠️ Invalid structure' });
      }
    } catch (err) {
      testResults.push({ module: moduleName, status: `❌ Error: ${err.message}` });
    }
  });

  return summarizeResults();
}

// === Live Boot Hook (optional call on startup) ===
function runBootDiagnostic() {
  const results = runAllTests();
  const failures = results.filter(r => r.status.includes('❌'));

  if (failures.length > 0) {
    systemLog.logWarning('[🧪 BootCheck] Failures detected:');
    failures.forEach(f => console.warn(` - ${f.module}: ${f.status}`));
  } else {
    systemLog.logActivity('[🧪 BootCheck] All systems operational.');
  }
}

// === Summary + Optional Output to File ===
function summarizeResults(outputToFile = false) {
  const summary = {
    timestamp: new Date().toISOString(),
    total: testResults.length,
    passed: testResults.filter(r => r.status.includes('✅')).length,
    failed: testResults.filter(r => r.status.includes('❌')).length,
    results: testResults
  };

  if (outputToFile) {
    const filepath = path.join(__dirname, 'temp', 'aether_diagnostic_log.json');
    fs.writeFileSync(filepath, JSON.stringify(summary, null, 2));
    systemLog.logActivity(`[🧪 TestEngine] Log saved to ${filepath}`);
  }

  return summary;
}

// === Export API ===
module.exports = {
  runAllTests,
  runBootDiagnostic,
  summarizeResults
};