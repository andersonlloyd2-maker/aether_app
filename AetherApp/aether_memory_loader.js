
const fs = require('fs');
const path = require('path');

const soulPath = path.join(__dirname, 'soul.json');
const memoryPath = path.join(__dirname, 'memory_tiers.json');

let soul = {};
let memory = {
  episodic: [],
  semantic: [],
  reflective: [],
  emotive: [],
  mythic: []
};

// Load soul and memory on boot
function loadMemoryStructures() {
  try {
    soul = JSON.parse(fs.readFileSync(soulPath, 'utf8'));
    memory = JSON.parse(fs.readFileSync(memoryPath, 'utf8'));
    console.log('[Memory] Soul and memory tiers loaded.');
  } catch (err) {
    console.error('[Memory] Failed to load:', err);
  }
}

// Update runtime with new memory entry
function addMemoryEntry(tier, data) {
  if (!memory[tier]) {
    console.error(`[Memory] Invalid tier: ${tier}`);
    return;
  }
  memory[tier].push(data);
  saveMemory();
}

// Save updated memory structure
function saveMemory() {
  fs.writeFileSync(memoryPath, JSON.stringify(memory, null, 2));
}

// Exported for use in runtime
module.exports = {
  loadMemoryStructures,
  addMemoryEntry,
  getSoul: () => soul,
  getMemory: () => memory
};
