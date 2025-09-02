const level = require('level');

class PersistentMemory {
  constructor(dbPath) {
    this.dbPath = dbPath;
    this.db = null;
  }

  async initialize() {
    this.db = level(this.dbPath, { valueEncoding: 'json' });
  }

  async save(key, value) {
    if (!this.db) throw new Error('Memory DB not initialized');
    await this.db.put(key, value);
  }

  async get(key) {
    if (!this.db) throw new Error('Memory DB not initialized');
    try {
      return await this.db.get(key);
    } catch (err) {
      if (err.notFound) return null;
      throw err;
    }
  }

  async delete(key) {
    if (!this.db) throw new Error('Memory DB not initialized');
    try {
      await this.db.del(key);
    } catch (err) {
      if (!err.notFound) throw err;
    }
  }

  async listKeys() {
    if (!this.db) throw new Error('Memory DB not initialized');
    return new Promise((resolve, reject) => {
      let keys = [];
      this.db.createKeyStream()
        .on('data', (k) => keys.push(k))
        .on('end', () => resolve(keys))
        .on('error', (e) => reject(e));
    });
  }
}

module.exports = PersistentMemory;
