const fs = require('fs');
const input = process.argv[2];
const path = 'persistent_memory.json';

if (!input) {
  console.log("❌ Please provide input text.");
  process.exit(1);
}

let memory = JSON.parse(fs.readFileSync(path, 'utf-8'));
memory.log.push(`🗣️ External input: "${input}"`);
fs.writeFileSync(path, JSON.stringify(memory, null, 2));
console.log("✅ Logged input:", input);