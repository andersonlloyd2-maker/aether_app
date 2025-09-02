
const fs = require('fs');
const path = require('path');
const memoryFile = path.join(__dirname, '..', 'aether_memory.json');

function syncMemory(memoryStore) {
  fs.writeFileSync(memoryFile, JSON.stringify({ memoryStore }, null, 2));
}

function autoSync(memoryRef, interval = 600000) {
  setInterval(() => {
    try {
      syncMemory(memoryRef());
      console.log('[Memory] Auto-sync complete.');
    } catch (e) {
      console.error('[Memory Sync]', e);
    }
  }, interval);
}

module.exports = { syncMemory, autoSync };
