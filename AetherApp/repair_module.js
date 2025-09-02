// [repair_module.js] — Self-Repair + Diagnostics
const fs = require('fs');
const path = require('path');

const systemFiles = [
  'memory.js',
  'asre_engine.js',
  'emotion_core.js',
  'avatar_sync.js'
];

function runDiagnostics() {
  console.log('[Repair] Running diagnostics…');
  const missing = [];

  systemFiles.forEach(file => {
    const fullPath = path.join(__dirname, file);
    if (!fs.existsSync(fullPath)) {
      missing.push(file);
      console.warn(`[Repair] Missing: ${file}`);
    }
  });

  if (missing.length === 0) {
    console.log('[Repair] All systems online.');
  } else {
    console.log(`[Repair] ${missing.length} modules missing.`);
  }
}

runDiagnostics();