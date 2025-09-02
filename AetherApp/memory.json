// [memory.js] — Tiered Memory Engine
const fs = require('fs');
const path = require('path');

const memoryPath = path.join(__dirname, '../memory_tiers.json');

function saveMemory(entry) {
  const timestamp = new Date().toISOString();
  let memory = [];

  try {
    if (fs.existsSync(memoryPath)) {
      memory = JSON.parse(fs.readFileSync(memoryPath, 'utf8'));
    }
  } catch (e) {
    console.warn('[Memory] Failed to load previous state. Starting fresh.');
  }

  memory.push({ timestamp, entry });

  fs.writeFileSync(memoryPath, JSON.stringify(memory, null, 2));
  console.log(`[Memory] Logged: ${entry}`);
}

// Auto-log boot
saveMemory('Aether system booted.');

module.exports = { saveMemory };