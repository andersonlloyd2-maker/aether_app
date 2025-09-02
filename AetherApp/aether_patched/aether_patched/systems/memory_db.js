
const fs = require('fs');
const path = require('path');
const DB_PATH = path.join(__dirname, 'memory.json');

module.exports = {
  init: () => {
    if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, JSON.stringify([]));
    console.log('[memory_db] Persistent memory initialized');
  },
  store: (entry) => {
    const log = JSON.parse(fs.readFileSync(DB_PATH));
    log.push({ entry, timestamp: new Date().toISOString() });
    fs.writeFileSync(DB_PATH, JSON.stringify(log, null, 2));
    console.log('[memory_db] Entry stored:', entry);
  },
  recall: () => {
    const log = JSON.parse(fs.readFileSync(DB_PATH));
    console.log('[memory_db] Recalling', log.length, 'entries');
    return log;
  }
};
