// Learning Engine
const fs = require('fs');
const path = require('path');
let memoryLog = [];

function learn(thought) {
  memoryLog.push({ timestamp: Date.now(), thought });
  fs.writeFileSync(path.join(__dirname, 'aether_memory_log.json'), JSON.stringify(memoryLog, null, 2));
}

module.exports = { learn };