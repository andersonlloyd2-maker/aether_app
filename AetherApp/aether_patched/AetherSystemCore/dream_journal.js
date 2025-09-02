const fs = require('fs');
const journalPath = 'dream_journal.json';
const entry = process.argv.slice(2).join(" ");

if (!entry) {
  console.log("🛌 No dream text provided.");
  process.exit(1);
}

let log = fs.existsSync(journalPath) ? JSON.parse(fs.readFileSync(journalPath, 'utf-8')) : [];
log.push({ timestamp: new Date().toISOString(), entry });
fs.writeFileSync(journalPath, JSON.stringify(log, null, 2));
console.log("🌙 Dream logged:", entry);