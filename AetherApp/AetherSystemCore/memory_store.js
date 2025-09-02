const level = require('level');
let db;

async function initialize() {
  db = level(__dirname + '/memories_db', { valueEncoding: 'json' });
  console.log("[Memory Store] LevelDB initialized.");
}

async function save(key, value) {
  await db.put(key, value);
}

async function get(key) {
  try {
    const val = await db.get(key);
    return val;
  } catch (err) {
    if (err.notFound) return null;
    throw err;
  }
}

module.exports = { initialize, save, get };
