const fs = require('fs');
const path = 'persistent_memory.json';

let memory = JSON.parse(fs.readFileSync(path, 'utf-8'));
let newLog = `📡 Input feedback at ${new Date().toISOString()}`;
memory.log.push(newLog);
fs.writeFileSync(path, JSON.stringify(memory, null, 2));
console.log("✅ Memory updated:", newLog);