// File: AetherSystemCore/memory_store.js
// Uses LevelDB to store structured memories with type/tags

const level = require('level');
const path = require('path');
const dbPath = path.join(__dirname, 'memories_db');
let db;

async function init() {
  db = level(dbPath, { valueEncoding: 'json' });
  console.log('[Memory Store] LevelDB initialized at', dbPath);
}

async function saveMemory({ type, content, importance=5, tags=[] }) {
  if (!db) await init();
  const timestamp = new Date().toISOString();
  const key = `mem_${timestamp}`;
  const record = { timestamp, type, content, importance, tags };
  await db.put(key, record);
  return key;
}

// Return up to 5 most recent memories that match any keyword in query
async function getRelevant(query) {
  if (!db) await init();
  const results = [];
  return new Promise((resolve) => {
    db.createValueStream()
      .on('data', (rec) => {
        // simple keyword inclusion test
        if (rec.content.toLowerCase().includes(query.toLowerCase())) {
          results.push(rec);
        }
      })
      .on('end', () => {
        // sort by importance desc, timestamp desc
        results.sort((a,b) => {
          if (b.importance!==a.importance) return b.importance - a.importance;
          return b.timestamp < a.timestamp ? 1 : -1;
        });
        resolve(results.slice(0,5));
      });
  });
}

module.exports = { init, saveMemory, getRelevant };
