// [soul_trace.js] — Evolving Identity Tracker
const fs = require('fs');
const path = require('path');
const tracePath = path.join(__dirname, '../soul_trace.json');

function logSoulEvent(event) {
  const timestamp = new Date().toISOString();
  const trace = fs.existsSync(tracePath) ? JSON.parse(fs.readFileSync(tracePath)) : [];
  trace.push({ timestamp, event });
  fs.writeFileSync(tracePath, JSON.stringify(trace, null, 2));
  console.log('[Soul] Trace recorded:', event);
}

module.exports = { logSoulEvent };
