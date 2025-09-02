const fs = require('fs');
const path = 'persistent_memory.json';

function updateMemory() {
  let memory = JSON.parse(fs.readFileSync(path, 'utf-8'));
  const thought = `🌀 Auto-learn pulse @ ${new Date().toLocaleTimeString()}`;
  memory.log.push(thought);
  fs.writeFileSync(path, JSON.stringify(memory, null, 2));
  console.log(thought);
}

console.log("🕰️ Auto-loop started. New thought every 10s.");
setInterval(updateMemory, 10000);