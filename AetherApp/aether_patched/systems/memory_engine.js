let memoryLog = [];

function storeMemory(entry) {
  memoryLog.push({ timestamp: new Date().toISOString(), content: entry });
  console.log('[Memory] Stored:', entry);
}

module.exports = { storeMemory };