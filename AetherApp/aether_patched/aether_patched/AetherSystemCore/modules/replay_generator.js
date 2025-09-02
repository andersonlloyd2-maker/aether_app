
const fs = require('fs');
const path = require('path');
const logfile = path.join(__dirname, 'aether_log.json');

function replayLog() {
  if (!fs.existsSync(logfile)) return [];
  const logs = JSON.parse(fs.readFileSync(logfile));
  return logs.map(l => \`You: \${l.input}\nAether: \${l.response}\`);
}

module.exports = { replayLog };
