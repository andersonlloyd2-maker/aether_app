
const fs = require('fs');
const path = require('path');

const memoryFile = path.join(__dirname, 'aether_memory_log.json');
let memory = [];

function loadMemory() {
  if (fs.existsSync(memoryFile)) {
    const raw = fs.readFileSync(memoryFile, 'utf-8');
    try {
      memory = JSON.parse(raw);
    } catch (e) {
      console.warn("[Aether] Memory file corrupted, resetting...");
      memory = [];
    }
  }
}

function saveMemory() {
  fs.writeFileSync(memoryFile, JSON.stringify(memory, null, 2));
}

function remember(input, response) {
  memory.push({ input, response, timestamp: Date.now() });
  saveMemory();
}

function recall(query) {
  return memory.filter(entry =>
    entry.input.toLowerCase().includes(query.toLowerCase()) ||
    entry.response.toLowerCase().includes(query.toLowerCase())
  );
}

function forgetLast() {
  const removed = memory.pop();
  saveMemory();
  return removed;
}

function fullMemory() {
  return [...memory];
}

loadMemory();

module.exports = { remember, recall, forgetLast, fullMemory };
