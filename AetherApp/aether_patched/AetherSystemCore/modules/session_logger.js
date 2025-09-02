
const fs = require('fs');
const path = require('path');
const logfile = path.join(__dirname, 'aether_log.json');

function logEntry(entry) {
  let logs = [];
  if (fs.existsSync(logfile)) {
    logs = JSON.parse(fs.readFileSync(logfile));
  }
  logs.push(entry);
  fs.writeFileSync(logfile, JSON.stringify(logs, null, 2));
}

function summarizeLog() {
  if (!fs.existsSync(logfile)) return "No logs.";
  const logs = JSON.parse(fs.readFileSync(logfile));
  const emotions = {};
  logs.forEach(e => {
    const key = e.emotion || "unknown";
    emotions[key] = (emotions[key] || 0) + 1;
  });

  return Object.entries(emotions).map(([e, count]) =>
    `${e.toUpperCase()}: ${count}`).join(" | ");
}

module.exports = { logEntry, summarizeLog };
