// === aether_memory.js — Memory Management and Recall System for Aether ===

const fs = require('fs');
const systemLog = require('./logging_system');

// ** Memory Storage Initialization (In-memory and Persistent Storage) **
let memoryStorage = {
  shortTerm: [],  // Short-term memory (temporary storage)
  longTerm: [],   // Long-term memory (persistent storage)
  memoryLimit: 1000,  // Max number of memory entries (can be adjusted)
};

// ** Save Memory Entry to Short-Term Memory **
function saveShortTermMemory(input, response) {
  const memoryEntry = {
    type: 'shortTerm',
    input: input,
    response: response,
    timestamp: Date.now(),
  };

  memoryStorage.shortTerm.push(memoryEntry);

  // Check if memory exceeds limit, prune if necessary
  if (memoryStorage.shortTerm.length > memoryStorage.memoryLimit) {
    memoryStorage.shortTerm.shift();  // Remove the oldest memory
  }

  console.log('Short-term memory saved.');
  systemLog.logActivity('Short-term memory saved.');
}

// ** Save Memory Entry to Long-Term Memory (Persistent Storage) **
function saveLongTermMemory(input, response) {
  const memoryEntry = {
    type: 'longTerm',
    input: input,
    response: response,
    timestamp: Date.now(),
  };

  memoryStorage.longTerm.push(memoryEntry);

  // Check if memory exceeds limit, prune if necessary
  if (memoryStorage.longTerm.length > memoryStorage.memoryLimit) {
    memoryStorage.longTerm.shift();  // Remove the oldest memory
  }

  console.log('Long-term memory saved.');
  systemLog.logActivity('Long-term memory saved.');
}

// ** Retrieve Short-Term Memory (Recent Memories) **
function getShortTermMemory() {
  console.log('Retrieving short-term memory...');
  systemLog.logActivity('Retrieving short-term memory...');
  return memoryStorage.shortTerm;
}

// ** Retrieve Long-Term Memory (Stored Data) **
function getLongTermMemory() {
  console.log('Retrieving long-term memory...');
  systemLog.logActivity('Retrieving long-term memory...');
  return memoryStorage.longTerm;
}

// ** Recall Memory (Combine Short and Long Term) **
function recallMemory() {
  console.log('Recalling combined memory...');
  systemLog.logActivity('Recalling combined memory...');
  return [...memoryStorage.shortTerm, ...memoryStorage.longTerm];
}

// ** Sync Memory with External Storage (e.g., file system or database) **
function syncMemoryToFile() {
  const memoryData = {
    shortTerm: memoryStorage.shortTerm,
    longTerm: memoryStorage.longTerm,
  };

  fs.writeFileSync('aether_memory.json', JSON.stringify(memoryData, null, 2));
  console.log('Memory synced to file.');
  systemLog.logActivity('Memory synced to file.');
}

// ** Load Memory from File (For System Recovery or Continuity) **
function loadMemoryFromFile() {
  if (fs.existsSync('aether_memory.json')) {
    const rawMemoryData = fs.readFileSync('aether_memory.json');
    const parsedMemoryData = JSON.parse(rawMemoryData);

    memoryStorage.shortTerm = parsedMemoryData.shortTerm || [];
    memoryStorage.longTerm = parsedMemoryData.longTerm || [];

    console.log('Memory loaded from file.');
    systemLog.logActivity('Memory loaded from file.');
  } else {
    console.log('No previous memory file found.');
    systemLog.logWarning('No previous memory file found.');
  }
}

// ** Process and Thread Memory (E.g., synchronize with cognitive systems) **
function memoryThread(input, response) {
  // Save to both short-term and long-term memory (can be adjusted as needed)
  saveShortTermMemory(input, response);
  saveLongTermMemory(input, response);
  
  // Optionally sync memory with external storage
  syncMemoryToFile();

  console.log('Memory thread processed.');
  systemLog.logActivity('Memory thread processed.');
}

// ** Clear Memory (For Reset or Privacy Concerns) **
function clearMemory() {
  memoryStorage.shortTerm = [];
  memoryStorage.longTerm = [];
  
  console.log('Memory cleared.');
  systemLog.logActivity('Memory cleared.');
}

// ** Debugging Memory (To Check Current Memory Status) **
function debugMemory() {
  console.log('Debugging Memory...');
  console.log('Short-Term Memory:', memoryStorage.shortTerm);
  console.log('Long-Term Memory:', memoryStorage.longTerm);
  systemLog.logActivity('Memory Debugging Complete');
}

// === Public Interface for Memory Management ===
module.exports = {
  saveShortTermMemory,
  saveLongTermMemory,
  getShortTermMemory,
  getLongTermMemory,
  recallMemory,
  syncMemoryToFile,
  loadMemoryFromFile,
  memoryThread,
  clearMemory,
  debugMemory,
};